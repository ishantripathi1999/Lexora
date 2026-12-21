import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
  Message,
  MessageAvatar,
  MessageContent,
} from "@/components/ui/message";

export default function AssistantTypingIndicator() {
  return (
    <Message
      role="status"
      aria-label="Lexora is generating a response"
      className="max-w-[800px]"
    >
      <MessageAvatar className="self-start overflow-visible bg-transparent">
        <span className="relative grid size-8 shrink-0 place-items-center">
          <span aria-hidden="true" className="assistant-avatar-halo" />
          <Avatar className="relative z-10 ring-1 ring-primary/40">
            <AvatarFallback className="text-primary">✦</AvatarFallback>
          </Avatar>
        </span>
      </MessageAvatar>
      <MessageContent>
        <Bubble variant="tinted">
          <BubbleContent className="flex items-center gap-1.5">
            {[0, 1, 2].map((dot) => (
              <span
                key={dot}
                aria-hidden="true"
                className="assistant-typing-dot inline-block size-2 rounded-full bg-primary"
                style={{
                  animation: `assistant-typing-jump 950ms cubic-bezier(0.34, 1.56, 0.64, 1) ${dot * 190}ms infinite`,
                }}
              />
            ))}
            <span className="sr-only">Generating response</span>
          </BubbleContent>
        </Bubble>
      </MessageContent>
    </Message>
  );
}
