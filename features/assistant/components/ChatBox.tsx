"use client";

import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Marker, MarkerContent } from "@/components/ui/marker";
import { MessageGroup } from "@/components/ui/message";
import { Textarea } from "@/components/ui/textarea";
import AssistantTypingIndicator from "@/features/assistant/components/AssistantTypingIndicator";
import ChatMessage from "@/features/assistant/components/ChatMessage";
import { useEffect, useState, useRef } from "react";
import { v4 as uuidv4 } from "uuid";
import type { ChatBoxProps, UserMessageInput } from "../types";
import type { ChatMessageView } from "@/features/assistant/types";
import NoChatHistory from "./NoChatHistory";

export default function ChatBox({ conversationId, messagesData, userInitial }: ChatBoxProps) {
  const [message, setMessage] = useState<string>("");
  const [chatHistory, setChatHistory] =
    useState<ChatMessageView[]>(messagesData);
  const [isMessageSending, setIsMessageSending] = useState<boolean>(false);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  async function handleSendMessage() {
    if (!message.trim().length) {
      return;
    }
    const clientId = uuidv4();
    setMessage("");
    setChatHistory((prev) => [
      ...prev,
      {
        id: clientId,
        conversationId,
        role: "user",
        content: message,
        clientId,
        status: "sending",
        createdAt: "",
      },
    ]);
    const requestBody = {
      conversationId,
      content: message,
      clientId,
    } satisfies UserMessageInput;

    setIsMessageSending(true);
    try {
      const response = await fetch("/api/ai/assistant", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });
      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }
      const jsonResponse = await response.json();
      const { userMessage, assistantMessage } = jsonResponse.data;

      setChatHistory((prev) =>
        prev.map((msg) =>
          msg.clientId === userMessage.clientId
            ? {
                id: userMessage._id.toString(),
                conversationId: userMessage.conversationId,
                role: userMessage.role,
                content: userMessage.content,
                clientId: userMessage.clientId,
                status: "sent",
                createdAt: userMessage.createdAt,
              }
            : msg,
        ),
      );
      setChatHistory((prev) => [
        ...prev,
        {
          id: assistantMessage._id.toString(),
          conversationId: assistantMessage.conversationId,
          role: assistantMessage.role,
          content: assistantMessage.content,
          createdAt: assistantMessage.createdAt,
        },
      ]);
    } catch {
      setChatHistory((prev) =>
        prev.map((msg) =>
          msg.clientId === clientId
            ? {
                ...msg,
                status: "failed",
              }
            : msg,
        ),
      );
    } finally {
      setIsMessageSending(false);
    }
  }

  async function handleRetry() {
    const failedMessage = chatHistory.find((msg) => msg.status === "failed");

    if (
      !failedMessage ||
      typeof failedMessage.content !== "string" ||
      !failedMessage.clientId
    ) {
      return;
    }

    const { content, clientId } = failedMessage;

    setChatHistory((prev) =>
      prev.map((msg) =>
        msg.status === "failed" ? { ...msg, status: "sending" } : msg,
      ),
    );
    const requestBody = {
      conversationId,
      content,
      clientId,
    } satisfies UserMessageInput;

    setIsMessageSending(true);
    try {
      const response = await fetch("/api/ai/assistant", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });
      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }
      const jsonResponse = await response.json();
      const { userMessage, assistantMessage } = jsonResponse.data;

      setChatHistory((prev) =>
        prev.map((msg) =>
          msg.clientId === userMessage.clientId
            ? {
                id: userMessage._id.toString(),
                conversationId: userMessage.conversationId,
                role: userMessage.role,
                content: userMessage.content,
                clientId: userMessage.clientId,
                status: "sent",
                createdAt: userMessage.createdAt,
              }
            : msg,
        ),
      );
      setChatHistory((prev) => [
        ...prev,
        {
          id: assistantMessage._id.toString(),
          conversationId: assistantMessage.conversationId,
          role: assistantMessage.role,
          content: assistantMessage.content,
          createdAt: assistantMessage.createdAt,
        },
      ]);
    } catch {
      setChatHistory((prev) =>
        prev.map((msg) =>
          msg.clientId === clientId
            ? {
                ...msg,
                status: "failed",
              }
            : msg,
        ),
      );
    } finally {
      setIsMessageSending(false);
    }
  }

  useEffect(() => {
    const container = messagesContainerRef.current;

    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [chatHistory]);

  return (
    <>
      <div
        className="min-h-0 flex-1 overflow-y-auto"
        ref={messagesContainerRef}
      >
        {chatHistory.length === 0 ? (
          <NoChatHistory />
        ) : (
          <MessageGroup className="mx-auto w-full max-w-[900px] gap-7 px-4 py-6 sm:gap-8 sm:px-7 sm:py-8">
            {chatHistory.map((message) => (
              <ChatMessage
                key={message.id}
                message={message}
                handleRetry={handleRetry}
                userInitial={userInitial}
              />
            ))}
            {isMessageSending && <AssistantTypingIndicator />}
          </MessageGroup>
        )}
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
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  if (isMessageSending || !message.trim().length) {
                    return;
                  }
                  handleSendMessage();
                }
                return;
              }}
            />
            <Button
              size="icon-sm"
              aria-label="Send message"
              className="absolute bottom-2 right-2 size-9 rounded-xl"
              disabled={isMessageSending || !message.trim().length}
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
