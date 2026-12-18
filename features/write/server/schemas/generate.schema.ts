import * as z from "zod";

const inputSchema = z.discriminatedUnion("operation", [
  z.object({
    text: z.string().nonempty("Cannot be empty"),
    operation: z.literal("summarize"),
    options: z
      .object({
        Length: z.enum(["Concise", "Balanced", "Detailed"]),
        Format: z.enum(["Paragraph", "Bullet Points"]),
      })
      .strict(),
  }),
  z.object({
    text: z.string().nonempty("Cannot be empty"),
    operation: z.literal("improveWriting"),
    options: z
      .object({
        Focus: z.enum([
          "Clarity and flow",
          "Grammar",
          "Conciseness",
          "Professional polish",
        ]),
      })
      .strict(),
  }),
  z.object({
    text: z.string().nonempty("Cannot be empty"),
    operation: z.literal("changeTone"),
    options: z
      .object({
        Tone: z.enum([
          "Professional",
          "Friendly",
          "Confident",
          "Academic",
          "Empathetic",
        ]),
      })
      .strict(),
  }),
  z.object({
    text: z.string().nonempty("Cannot be empty"),
    operation: z.literal("generateEmail"),
    options: z
      .object({
        Purpose: z.enum([
          "Follow-up",
          "Introduction",
          "Request",
          "Announcement",
        ]),
        Tone: z.enum(["Warm and professional", "Friendly", "Formal"]),
        Subject: z.enum(["yes", "no"]),
      })
      .strict(),
  }),
  z.object({
    text: z.string().nonempty("Cannot be empty"),
    operation: z.literal("translate"),
    options: z
      .object({
        From: z.enum(["English", "Hindi", "Spanish", "French"]),
        To: z.enum(["English", "Hindi", "Spanish", "French"]),
      })
      .strict(),
  }),
]);

const outputSchema = z.object({
  resultTitle: z.string(),
  resultText: z.string(),
});

const responseJsonSchema = {
  type: "object",
  properties: {
    resultTitle: {
      type: "string",
      description: "A concise, meaningful title suitable for a saved document.",
    },
    resultText: {
      type: "string",
      description:
        "The complete generated content for the requested operation.",
    },
  },
  required: ["resultTitle", "resultText"],
};

export { inputSchema, outputSchema, responseJsonSchema };
