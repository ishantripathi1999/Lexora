import ai from "@/lib/gemini";
import { runTool } from "@/features/assistant/server/tools/handlers";
import {
  searchDocumentsDeclaration,
  searchHistoryDeclaration,
  getDocumentDetailsDeclaration,
  getHistoryDetailsDeclaration,
} from "@/features/assistant/server/tools/functionDeclarations";
import { getAssistantSystemInstruction } from "@/features/assistant/server/prompts/systemInstruction";
import {
  assistantResponseJsonSchema,
  assistantResponseSchema,
} from "@/features/assistant/server/schemas";
import type { AssistantResponse } from "@/features/assistant/server/types";
import type { AssistantBlockResponse } from "@/features/assistant/types";

const MAX_TOOL_CALL_ROUNDS = 5;

async function runAssistant(
  input: string,
  user: string,
  lastInteractionId: string,
): Promise<{ blocks: AssistantBlockResponse[]; lastInteractionId: string }> {
  try {
    const system_instruction = getAssistantSystemInstruction();

    let interaction = await ai.interactions.create({
      model: "gemini-3.5-flash-lite",
      system_instruction,
      input,
      previous_interaction_id: lastInteractionId,
      tools: [
        searchDocumentsDeclaration,
        searchHistoryDeclaration,
        getDocumentDetailsDeclaration,
        getHistoryDetailsDeclaration,
      ],
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: assistantResponseJsonSchema,
      },
    });

    const frontendData: AssistantBlockResponse[] = [];
    let finalMessageId = interaction?.id || "";
    let toolCallRounds = 0;
    while (true) {
      const functionCalls =
        interaction?.steps?.filter((step) => step.type === "function_call") ||
        [];

      if (!functionCalls.length) {
        break;
      }

      if (toolCallRounds >= MAX_TOOL_CALL_ROUNDS) {
        throw new Error(
          `Assistant exceeded the maximum of ${MAX_TOOL_CALL_ROUNDS} tool-call rounds.`,
        );
      }
      toolCallRounds += 1;

      const functionResults = [];
      for (const step of functionCalls) {
        const { name: stepName, id: stepId, arguments: args } = step;
        const result = await runTool(stepName, args, user);
        if (!result.success) {
          functionResults.push({
            type: "function_result" as const,
            name: stepName,
            call_id: stepId,
            is_error: true,
            result,
          });
          continue;
        }
        functionResults.push({
          type: "function_result" as const,
          name: stepName,
          call_id: stepId,
          result: { success: true, data: result.data },
        });
        if (result.name === "searchDocuments") {
          frontendData.push({ type: "document_list", data: result.data });
        } else if (result.name === "searchHistory") {
          frontendData.push({ type: "history_list", data: result.data });
        } else if (result.name === "getDocumentDetails") {
          frontendData.push({ type: "document_details", data: result.data });
        } else if (result.name === "getHistoryDetails") {
          frontendData.push({ type: "history_details", data: result.data });
        }
      }

      interaction = await ai.interactions.create({
        model: "gemini-3.5-flash-lite",
        system_instruction,
        input: functionResults,
        tools: [
          searchDocumentsDeclaration,
          searchHistoryDeclaration,
          getDocumentDetailsDeclaration,
          getHistoryDetailsDeclaration,
        ],
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: assistantResponseJsonSchema,
        },
        previous_interaction_id: interaction.id,
      });
      finalMessageId = interaction?.id || "";
    }
    const jsonOutput = JSON.parse(interaction.output_text as string);
    const validatedResponse: AssistantResponse =
      assistantResponseSchema.parse(jsonOutput);

    return {
      blocks: [
        {
          type: "text",
          content: validatedResponse.message,
        },
        ...frontendData,
        // {
        //   type: "text",
        //   content: validatedResponse.followUpMessage,
        // },
      ],
      lastInteractionId: finalMessageId,
    };
  } catch (error) {
    throw error;
  }
}

export default runAssistant;
