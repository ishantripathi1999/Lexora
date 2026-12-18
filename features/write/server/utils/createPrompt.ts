import type { GenerateInput } from "@/features/write/types";

function createPrompt({ text, operation, options }: GenerateInput) {
  const prompt = `text = ${text}
operation = ${operation}
Options = ${JSON.stringify(options)}`;
  return prompt;
}

export { createPrompt };
