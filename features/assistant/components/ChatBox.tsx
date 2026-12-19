"use client";

import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Marker, MarkerContent } from "@/components/ui/marker";
import { MessageGroup } from "@/components/ui/message";
import { Textarea } from "@/components/ui/textarea";
import ChatMessage from "@/features/assistant/components/ChatMessage";
import { useState } from "react";
import type { Document } from "@/features/documents/types";
import type { HistoryItem } from "@/features/history/types";
import { v4 as uuidv4 } from "uuid";

type AssistantChatBlock =
  | { type: "text"; content: string }
  | { type: "document_list"; data: Document[] }
  | { type: "history_list"; data: HistoryItem[] };

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string | AssistantChatBlock[];
  status: "sending" | "sent" | "failed";
  clientId: string;
};

// const sampleChat: ChatMessage[] = [
//   {
//     _id: "6b2021b57dd255d720877001",
//     conversationId: "6b2021b57dd255d720877101",
//     role: "user",
//     content: "Show my recent documents.",
//     createdAt: new Date("2026-12-18T09:16:00+05:30"),
//   },
//   {
//     _id: "6b2021b57dd255d720877002",
//     conversationId: "6b2021b57dd255d720877101",
//     role: "assistant",
//     blocks: [
//       { type: "text", content: "Here are your recent documents." },
//       {
//         type: "document_list",
//         data: [
//           {
//             _id: "doc-react-patterns",
//             title: "Reusable React Component Patterns",
//             date: "Today · 9:18 AM",
//             response:
//               "Keep components focused, use clear props, and place state near the UI that depends on it to improve reuse and testing.",
//           },
//           {
//             _id: "doc-next-router",
//             title: "Next.js App Router Notes",
//             date: "Yesterday · 4:35 PM",
//             response:
//               "The App Router maps folders to routes, uses Server Components for server-side work, and supports route-level loading and error UI.",
//           },
//           {
//             _id: "doc-mongodb-indexing",
//             title: "MongoDB Indexing Checklist",
//             date: "Dec 15 · 2:10 PM",
//             response:
//               "Index frequently filtered or sorted fields, verify query plans, and balance faster reads against storage and write costs.",
//           },
//         ],
//       },
//       {
//         type: "text",
//         content:
//           "Select a document to open it and continue where you left off.",
//       },
//     ],
//     createdAt: new Date("2026-12-18T09:16:02+05:30"),
//   },
//   {
//     _id: "6b2021b57dd255d720877003",
//     conversationId: "6b2021b57dd255d720877102",
//     role: "user",
//     content: "Show my latest writing history.",
//     createdAt: new Date("2026-12-18T09:20:00+05:30"),
//   },
//   {
//     _id: "6b2021b57dd255d720877004",
//     conversationId: "6b2021b57dd255d720877102",
//     role: "assistant",
//     blocks: [
//       { type: "text", content: "Here are your latest writing operations." },
//       {
//         type: "history_list",
//         data: [
//           {
//             _id: "history-project-update",
//             title: "Project Update",
//             date: "Today · 10:42 AM",
//             response:
//               "The project is slightly behind schedule because testing took longer than expected.",
//           },
//           {
//             _id: "history-typescript-summary",
//             title: "TypeScript Validation Summary",
//             date: "Yesterday · 9:18 AM",
//             response:
//               "TypeScript checks code at compile time, while runtime validation verifies actual API data as it enters the application.",
//           },
//           {
//             _id: "history-email-followup",
//             title: "Proposal Follow-up Email",
//             date: "Dec 15 · 4:35 PM",
//             response:
//               "Hi Maya, I wanted to follow up on the proposal I shared. When you have a chance, I’d love to hear your thoughts.",
//           },
//         ],
//       },
//       {
//         type: "text",
//         content:
//           "You can visit your history page to browse all previous operations.",
//       },
//     ],
//     createdAt: new Date("2026-12-18T09:20:02+05:30"),
//   },
// ];

export default function ChatBox() {
  const [message, setMessage] = useState<string>("");
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isMessageSending, setIsMessageSending] = useState<boolean>(false);

  async function handleSendMessage() {
    let clientId = uuidv4();
    setIsMessageSending(true);
    setChatHistory((prev) => [
      ...prev,
      {
        id: clientId,
        role: "user",
        content: message,
        status: "sending",
        clientId,
      },
    ]);
    try {
      const response = await fetch("/api/ai/route", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });
      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }
      const jsonResponse = await response.json();
      const { userMessage, assistantMessage } = jsonResponse.data;
      setChatHistory((prev) =>
        prev.map((msg) =>
          msg.clientId === userMessage.clientId
            ? { ...msg, status: "sent", id: userMessage._id }
            : msg,
        ),
      );
      setChatHistory((prev) => [...prev, assistantMessage]);
    } catch (error) {
    } finally {
      setIsMessageSending(false);
      setMessage("");
    }
  }
  return (
    <>
      <div className="min-h-0 flex-1 overflow-y-auto">
        <MessageGroup className="mx-auto w-full max-w-[900px] gap-7 px-4 py-6 sm:gap-8 sm:px-7 sm:py-8">
          <Marker
            variant="separator"
            className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground/70"
          >
            <MarkerContent>Today</MarkerContent>
          </Marker>
          {chatHistory.map((message, idx) => (
            <ChatMessage key={idx} message={message} />
          ))}
        </MessageGroup>
      </div>

      <footer className="border-t border-border/70 bg-background/65 px-3 pb-3 pt-3 backdrop-blur-xl sm:px-6 sm:pb-4 sm:pt-4">
        <div className="mx-auto w-full max-w-[850px]">
          <div className="relative">
            <Textarea
              aria-label="Message the AI assistant"
              placeholder="Message Lexora…"
              className="min-h-[78px] resize-none rounded-2xl border-0 bg-input px-4 py-3 pb-12 text-[15px] leading-relaxed shadow-inner shadow-black/15 placeholder:text-muted-foreground/80 focus-visible:ring-2 focus-visible:ring-primary/20 md:text-[15px]"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <Button
              size="icon-sm"
              aria-label="Send message"
              className="absolute bottom-2 right-2 size-9 rounded-xl"
              disabled={isMessageSending || !message.length}
              onClick={handleSendMessage}
            >
              <Send className="size-4" />
            </Button>
          </div>
        </div>
      </footer>
    </>
  );
}
