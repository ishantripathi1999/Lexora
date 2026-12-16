import * as z from "zod";
import { inputSchema } from "@/features/write/server/schema";


type Input = z.infer<typeof inputSchema>;

function createPrompt({ text, operation, options }: Input) {
  const prompt = `text = ${text}
operation = ${operation}
Options = ${JSON.stringify(options)}`;
  return prompt;
}


export {createPrompt}
