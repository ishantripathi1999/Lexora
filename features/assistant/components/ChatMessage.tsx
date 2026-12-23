import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import { CircleAlert, RotateCcw } from "lucide-react";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
} from "@/components/ui/message";
import type { ChatMessageView } from "@/features/assistant/types";
import DataList from "./DataList";
import DocumentDetails from "./DocumentDetails";
import HistoryDetails from "./HistoryDetails";

export default function ChatMessage({
  message,
  handleRetry,
  userInitial,
}: {
  message: ChatMessageView;
  handleRetry: () => void;
  userInitial: string;
}) {
  const isUser = message.role === "user";

  return (
    <Message
      align={isUser ? "end" : "start"}
      className={isUser ? "ml-auto max-w-[min(82%,680px)]" : "max-w-[800px]"}
    >
      <MessageAvatar>
        <Avatar>
          <AvatarFallback className={!isUser ? "text-primary" : undefined}>
            {isUser ? userInitial : "✦"}
          </AvatarFallback>
        </Avatar>
      </MessageAvatar>
      <MessageContent>
        <Bubble variant={isUser ? "default" : "tinted"}>
          <BubbleContent>
            {typeof message.content === "string" ? (
              <p>{message.content}</p>
            ) : (
              message.content.map((block, index) => {
                if (block.type === "text") {
                  return <p key={`text-${index}`}>{block.content}</p>;
                }

                if (block.type === "document_list") {
                  return (
                    <DataList
                      key={`documents-${index}`}
                      type="document_list"
                      items={block.data}
                    />
                  );
                }

                if (block.type === "history_list") {
                  return (
                    <DataList
                      key={`history-${index}`}
                      type="history_list"
                      items={block.data}
                    />
                  );
                }

                if (block.type === "document_details") {
                  return (
                    <DocumentDetails
                      key={`document-${block.data.id}-${index}`}
                      id={block.data.id}
                      title={block.data.title}
                      createdAt={block.data.createdAt}
                      updatedAt={block.data.updatedAt}
                      operation={block.data.operation}
                      content={block.data.response}
                    />
                  );
                }

                if (block.type === "history_details") {
                  return (
                    <HistoryDetails
                      key={`history-${block.data.id}-${index}`}
                      id={block.data.id}
                      title={block.data.title}
                      original={block.data.original}
                      response={block.data.response}
                      operation={block.data.operation}
                      createdAt={block.data.createdAt}
                    />
                  );
                }

                return null;
              })
            )}
          </BubbleContent>
        </Bubble>
        {message.status === "failed" && (
          <MessageFooter className="gap-2 px-1 pt-1">
            <span className="inline-flex items-center gap-1.5 text-destructive">
              <CircleAlert className="size-3.5" />
              Message not sent
            </span>
            <Button
              type="button"
              variant="ghost"
              size="xs"
              className="h-7 gap-1.5 px-2 text-foreground hover:bg-muted"
              onClick={handleRetry}
            >
              <RotateCcw className="size-3.5" />
              Retry
            </Button>
          </MessageFooter>
        )}
      </MessageContent>
    </Message>
  );
}
