import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
} from "@/components/ui/message";
import type { ChatMessageView } from "@/features/assistant/types";
import DataList from "./DataList";

export default function ChatMessage({ message }: { message: ChatMessageView }) {
  const isUser = message.role === "user";

  return (
    <Message
      align={isUser ? "end" : "start"}
      className={isUser ? "ml-auto max-w-[min(82%,680px)]" : "max-w-[800px]"}
    >
      <MessageAvatar>
        <Avatar>
          <AvatarFallback className={!isUser ? "text-primary" : undefined}>
            {isUser ? "ME" : "✦"}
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

                return null;
              })
            )}
          </BubbleContent>
        </Bubble>
        {message.status === "sending" && (
          <MessageFooter>Sending...</MessageFooter>
        )}
        {message.status === "failed" && (
          <MessageFooter>Failed. Retry</MessageFooter>
        )}
        {message.status === "sent" && <MessageFooter>Sent</MessageFooter>}
      </MessageContent>
    </Message>
  );
}
