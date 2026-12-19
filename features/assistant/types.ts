import * as z from "zod";
import {
  searchDocumentsArgsSchema,
  searchHistoryArgsSchema,
} from "@/features/assistant/server/schemas";
import type { Types } from "mongoose";
import type { DocumentRecord } from "../documents/types";
import type { HistoryRecord } from "../history/types";

export type SearchDocumentsArgs = z.infer<typeof searchDocumentsArgsSchema>;
export type SearchHistoryArgs = z.infer<typeof searchHistoryArgsSchema>;

export type AssistantBlock =
  | { type: "text"; content: string }
  | { type: "document_list"; content: DocumentRecord }
  | { type: "history_list"; content: HistoryRecord };

export interface Message {
  conversationId: Types.ObjectId;
  role: "user" | "assistant";
  content: string | AssistantBlock[];
  clientId?: string;
}

export interface Conversation {
  user: Types.ObjectId;
  title: string;
}
