import ai from "@/lib/gemini";
import { availableTools, isValidToolName } from "./tools";
import { searchDocumentsDeclaration, searchHistoryDeclaration } from "./functionDeclarations";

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

async function runAssistant(input: string) {
  try {
    const currentDateContext = getCurrentDateContext();

    const system_instruction = `
${baseSystemInstruction}

${currentDateContext}
`;

    const interaction = await ai.interactions.create({
      model: "gemini-3.5-flash-lite",
      system_instruction,
      input,
      tools: [searchDocumentsDeclaration, searchHistoryDeclaration],
    });

    if (interaction.steps) {
      const functions = interaction.steps.filter(
        (step) => step.type === "function_call",
      );
      while (true) {
        if (functions.length != 0) {
          let result = [];
          for (const step of functions) {
            const name = step.name;

            if (!name || !isValidToolName(name)) {
              throw new Error(`Unknown tool: ${name}`);
            }
            const func = availableTools[name];
          }
        }
      }
    }

    return interaction;
  } catch (error) {
    throw error;
  }
}

export default runAssistant;
