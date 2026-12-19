import * as z from "zod";
import { operationValues } from "@/types/operation";

const searchDocumentsArgsSchema = z
  .object({
    user: z.string(),

    query: z.string().trim().min(1).optional(),

    operation: z.array(z.enum(operationValues)).optional(),

    fromDate: z.iso.date().optional(),

    toDate: z.iso.date().optional(),

    sortBy: z.enum(["createdAt", "updatedAt"]).default("createdAt"),

    sortOrder: z.enum(["asc", "desc"]).default("desc"),

    limit: z.number().int().min(1).max(50).default(10),
  })
  .refine(
    (data) => !data.fromDate || !data.toDate || data.fromDate <= data.toDate,
    {
      message: "fromDate cannot be later than toDate",
      path: ["fromDate"],
    },
  );

const searchHistoryArgsSchema = z
  .object({
    user: z.string(),

    query: z.string().trim().min(1).optional(),

    operation: z.array(z.enum(operationValues)).optional(),

    fromDate: z.iso.date().optional(),

    toDate: z.iso.date().optional(),

    sortBy: z.enum(["createdAt", "updatedAt"]).default("createdAt"),

    sortOrder: z.enum(["asc", "desc"]).default("desc"),

    limit: z.number().int().min(1).max(50).default(10),
  })
  .refine(
    (data) => !data.fromDate || !data.toDate || data.fromDate <= data.toDate,
    {
      message: "fromDate cannot be later than toDate",
      path: ["fromDate"],
    },
  );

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

const userMessageSchema = z.object({
  conversationId: z.string().min(1, "Conversation ID is required"),

  content: z.string().trim().min(1, "Message cannot be empty"),

  clientId: z.string().uuid("Invalid client ID"),
});

export {
  assistantResponseSchema,
  assistantResponseJsonSchema,
  searchDocumentsArgsSchema,
  searchHistoryArgsSchema,
  userMessageSchema,
};
