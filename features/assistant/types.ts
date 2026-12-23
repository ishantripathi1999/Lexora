import type { Document } from "@/features/documents/types";
import type { HistoryItem } from "@/features/history/types";

export type AssistantListItem = Pick<
  Document | HistoryItem,
  "id" | "title" | "response" | "date" | "operation"
>;

export type AssistantDocumentDetails = {
  id: string;
  title: string;
  response: string;
  operation: Document["operation"];
  createdAt: string;
  updatedAt: string;
};

export type AssistantHistoryDetails = {
  id: string;
  title: string;
  original: string;
  response: string;
  operation: HistoryItem["operation"];
  createdAt: string;
};

export type AssistantBlockResponse =
  | { type: "text"; content: string }
  | { type: "document_list"; data: AssistantListItem[] }
  | { type: "history_list"; data: AssistantListItem[] }
  | { type: "document_details"; data: AssistantDocumentDetails }
  | { type: "history_details"; data: AssistantHistoryDetails };

export type MessageResponse = {
  id: string;
  conversationId: string;
  role: "user" | "assistant";
  content: string | AssistantBlockResponse[];
  clientId?: string;
  createdAt: string;
};

export type ChatMessageStatus = "sending" | "sent" | "failed";

export type ChatMessageView = MessageResponse & {
  status?: ChatMessageStatus;
};

export interface UserMessageInput {
  conversationId: string;
  content: string;
  clientId: string;
}

export interface ChatBoxProps {
  conversationId: string;
  messagesData: MessageResponse[];
  userInitial: string;
}
