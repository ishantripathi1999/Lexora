import * as z from "zod";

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

export { assistantResponseSchema, assistantResponseJsonSchema };
