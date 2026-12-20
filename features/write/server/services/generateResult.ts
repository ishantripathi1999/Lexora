import ai from "@/lib/gemini";
import { generateResultSystemInstruction } from "@/features/write/server/prompts/generateResult";
import {
  outputSchema,
  responseJsonSchema,
} from "@/features/write/server/schemas/generate.schema";
import type { GenerateOutput } from "@/features/write/server/types";

async function generateResult(input: string): Promise<GenerateOutput> {
  try {
    const interaction = await ai.interactions.create({
      model: "gemini-3.5-flash-lite",
      system_instruction: generateResultSystemInstruction,
      input,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: responseJsonSchema,
      },
    });
    const jsonOutput = JSON.parse(interaction.output_text as string);
    const validatedOutput = outputSchema.parse(jsonOutput);
    return validatedOutput;
  } catch (error) {
    throw error;
  }
}

export default generateResult;
