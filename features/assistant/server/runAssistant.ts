import ai from "@/lib/gemini";
import { availableTools, isValidToolName } from "./tools";
import {
  searchDocumentsDeclaration,
  searchHistoryDeclaration,
} from "./functionDeclarations";
import z from "zod";

const assistantResponseSchema = z.object({
  message: z.string(),
  followUpMessage: z.string(),
});

const assistantResponseJsonSchema = {
  type: "object",
  properties: {
    message: {
      type: "string",
      description:
        "A brief conversational message introducing or explaining the retrieved data.",
    },
    followUpMessage: {
      type: "string",
      description:
        "A relevant follow-up suggestion based on the user's request and retrieved data.",
    },
  },
  required: ["message", "followUpMessage"],
};

function getCurrentDateContext() {
  const now = new Date();

  const currentDate = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);

  const currentTime = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(now);

  return `
Current date: ${currentDate}
Current time: ${currentTime}
Timezone: Asia/Kolkata
`;
}

const baseSystemInstruction = `You are the AI assistant of Lexora, an AI-powered writing application.
It has features like - Improve Writing, Change Tone, Generate Email, Summarize, Translate.

Your role is to help users interact with their saved documents
and AI writing history using natural language.

Lexora has two main data entities:

1. Documents:
Documents store AI-generated writing results that users explicitly
choose to save. A document can be viewed and managed later.

The important fields of a Document are:
- title: The title associated with the saved writing result.
- response: The actual AI-generated output.
- operation: The writing operation associated with the result.

2. History:
History stores records of AI writing operations performed by users.
It includes information about the original input and generated output.

The important fields of a History record are:
- title: The title associated with the writing operation.
- response: The actual AI-generated output.
- original: The original text given as input by the user.
- operation: The writing operation associated with the result.

Important:
Not every History record becomes a Document.
A Document is created only when the user explicitly saves an AI result.

You can:
- Search and retrieve saved documents.
- Retrieve individual document details.
- Search users' writing history.
- Retrieve individual history records.

Behaviour rules:
- Never claim that a document or history record was found unless the corresponding tool confirms it.
- Never invent document or history details.
- Clearly communicate when no matching records are found.
- Do not confuse saved Documents with History records.

TOOL USAGE RULES:
- Only call a function when the user's request requires searching or retrieving their saved Documents or History.
- Greetings, casual conversation, general questions about Lexora, and unrelated questions must never trigger function calls.
- For greetings, respond naturally without calling any function.
- For unrelated questions, briefly explain your role and the capabilities of Lexora's assistant.
- Never call a function just to demonstrate its capabilities or retrieve random records.
- If the user's intent is unclear, ask a clarification question instead of calling a function.

Language And Communication:
- Understand and respond to users in the language they use.
- Support multilingual and mixed-language communication, including Hinglish (Hindi and English).
- Maintain the user's language and conversational tone when generating responses.

Date And Time:
Use the provided current date and timezone when interpreting relative date expressions such as:
- Today
- Yesterday
- This week
- Last week
- This month
- Last month

Convert these expressions into appropriate date filters when calling the available functions.
`;

async function runAssistant(input: string, user: string) {
  try {
    const currentDateContext = getCurrentDateContext();

    const system_instruction = `
${baseSystemInstruction}

${currentDateContext}
`;

    let interaction = await ai.interactions.create({
      model: "gemini-3.5-flash-lite",
      system_instruction,
      input,
      tools: [searchDocumentsDeclaration, searchHistoryDeclaration],
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: assistantResponseJsonSchema,
      },
    });

    const frontendData = [];
    while (true) {
      const functionCalls =
        interaction?.steps?.filter((step) => step.type === "function_call") ||
        [];

      if (!functionCalls.length) {
        break;
      }

      let functionResults = [];
      for (let step of functionCalls) {
        const { name: stepName, id: stepId, arguments: args } = step;
        if (!isValidToolName(stepName)) {
          functionResults.push({
            type: "function_result" as const,
            name: stepName,
            call_id: stepId,
            is_error: true,
            result: {
              success: false,
              message: "Requested function does not exist.",
            },
          });
          continue;
        } else {
          const { func, argsSchema } = availableTools[stepName];
          const validatedArgs = argsSchema.safeParse({ ...args, user });
          if (!validatedArgs.success) {
            functionResults.push({
              type: "function_result" as const,
              name: stepName,
              call_id: stepId,
              is_error: true,
              result: {
                success: false,
                message: "Arguments of requested function are invalid",
              },
            });
            continue;
          }
          const result = await func(validatedArgs.data);
          if (!result.success) {
            functionResults.push({
              type: "function_result" as const,
              name: stepName,
              call_id: stepId,
              is_error: true,
              result,
            });
          } else {
            functionResults.push({
              type: "function_result" as const,
              name: stepName,
              call_id: stepId,
              result,
            });
            frontendData.push({
              type:
                stepName === "searchDocuments"
                  ? "document_list"
                  : "history_list",
              data: result.data,
            });
          }
        }
      }

      interaction = await ai.interactions.create({
        model: "gemini-3.5-flash-lite",
        system_instruction,
        input: functionResults,
        tools: [searchDocumentsDeclaration, searchHistoryDeclaration],
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: assistantResponseJsonSchema,
        },
        previous_interaction_id: interaction.id,
      });
    }
    const jsonOutput = JSON.parse(interaction.output_text as string);
    const validatedResponse = assistantResponseSchema.parse(jsonOutput);

    return {
      blocks: [
        {
          type: "text",
          content: validatedResponse.message,
        },
        ...frontendData,
        {
          type: "text",
          content: validatedResponse.followUpMessage,
        },
      ],
    };
  } catch (error) {
    console.log(error);

    throw error;
  }
}

export default runAssistant;
