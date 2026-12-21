import type * as z from "zod";
import type { AssistantBlockResponse } from "@/features/assistant/types";
import type { Types } from "mongoose";
import type {
  assistantResponseSchema,
  searchArgsSchema,
  userMessageSchema,
} from "@/features/assistant/server/schemas";

export type SearchArgs = z.infer<typeof searchArgsSchema>;
export type AssistantResponse = z.infer<typeof assistantResponseSchema>;
export type UserMessageInput = z.infer<typeof userMessageSchema>;

export type ToolResult<T> =
  | { success: true; length: number; data: T }
  | { success: false; message: string };

export type MessageRecord = {
  conversationId: Types.ObjectId;
  role: "user" | "assistant";
  content: string | AssistantBlockResponse[];
  clientId?: string;
  createdAt: Date;
  updatedAt: Date;
};

export interface ConversationRecord {
  user: Types.ObjectId;
  title: string;
  lastInteractionId: string;
  createdAt: Date;
  updatedAt: Date;
}
