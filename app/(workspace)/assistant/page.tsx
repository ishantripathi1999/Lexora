import type { ReactNode } from "react";
import { ArrowUpRight, Clock3, FileText, Search, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

function AssistantMark() {
  return (
    <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-primary/10 text-[15px] font-semibold leading-none text-primary">
      ✦
    </span>
  );
}

function ChatMessage({
  role,
  children,
}: {
  role: "assistant" | "user";
  children: ReactNode;
}) {
  const isUser = role === "user";

  return (
    <div className={`flex items-start gap-3 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && <AssistantMark />}
      <div
        className={`min-w-0 max-w-[min(94%,780px)] rounded-xl border px-4 py-3 text-[14px] leading-[1.7] ${
          isUser
            ? "border-primary/20 bg-accent/80 text-foreground"
            : "rounded-tl-[4px] border-border bg-card text-foreground"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

function AssistantReply({
  intro,
  children,
}: {
  intro: string;
  children: ReactNode;
}) {
  return (
    <ChatMessage role="assistant">
      <p>{intro}</p>
      <div className="mt-3">{children}</div>
    </ChatMessage>
  );
}

function VisitButton({ label }: { label: string }) {
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label={label}
      className="size-8 shrink-0 rounded-md text-muted-foreground hover:text-primary"
    >
      <ArrowUpRight className="size-4" />
    </Button>
  );
}

function ResultList({
  items,
  kind,
}: {
  items: string[];
  kind: "document" | "history";
}) {
  const Icon = kind === "document" ? FileText : Clock3;

  return (
    <div className="divide-y divide-border rounded-xl border border-border bg-background/60 px-3">
      {items.map((title) => (
        <div key={title} className="flex min-h-12 items-center gap-3 py-1">
          <Icon className="size-4 shrink-0 text-primary" />
          <span className="min-w-0 flex-1 truncate text-[14px] font-medium text-foreground">
            {title}
          </span>
          <VisitButton label={`Open ${kind}: ${title}`} />
        </div>
      ))}
    </div>
  );
}

export default function AssistantPage() {
  return (
    <main className="flex h-[calc(100dvh-2.5rem)] min-h-[650px] flex-col px-4 pb-4 sm:px-6 lg:px-8">
      <header className="border-b border-border py-4 sm:py-5">
        <h1 className="font-heading text-[30px] font-semibold tracking-[-0.8px] text-foreground">
          AI Assistant
        </h1>
        <p className="mt-0.5 text-[14px] text-muted-foreground sm:text-[15px]">
          Your personal workspace assistant
        </p>
      </header>

      <section className="flex min-h-0 flex-1 flex-col pt-2">
        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="mx-auto flex w-full max-w-[850px] flex-col gap-5 py-5 sm:gap-6 sm:py-7">
            <ChatMessage role="user">Show my recent documents.</ChatMessage>
            <AssistantReply intro="Here are your recent documents.">
              <ResultList
                kind="document"
                items={[
                  "JavaScript Patterns for UI",
                  "Node.js Runtime Notes",
                  "Meeting Notes",
                ]}
              />
            </AssistantReply>

            <ChatMessage role="user">Show my recent history.</ChatMessage>
            <AssistantReply intro="Here are your latest writing operations.">
              <ResultList
                kind="history"
                items={[
                  "Improve writing · Project update",
                  "Summarize · Node.js Runtime Notes",
                  "Generate email · Proposal follow-up",
                ]}
              />
            </AssistantReply>

            <ChatMessage role="user">Summarize my Node.js document.</ChatMessage>
            <AssistantReply intro="Here’s a summary of your document, Node.js Runtime Notes.">
              <Card className="gap-0 rounded-xl border-border bg-background/60 p-0 shadow-none ring-0">
                <CardContent className="p-4">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-muted-foreground">
                    <span>Document</span>
                    <span aria-hidden="true">·</span>
                    <span>Updated yesterday</span>
                  </div>
                  <p className="mt-3 text-[14px] leading-relaxed text-foreground">
                    Node.js runs JavaScript outside the browser using the V8 engine. Its event loop
                    coordinates asynchronous work, helping applications handle I/O without blocking.
                  </p>
                  <div className="mt-3 flex justify-end border-t border-border pt-2">
                    <VisitButton label="Open Node.js Runtime Notes" />
                  </div>
                </CardContent>
              </Card>
            </AssistantReply>

            <ChatMessage role="user">Show the result of my latest writing improvement.</ChatMessage>
            <AssistantReply intro="Here’s the result of your latest writing improvement.">
              <Card className="gap-0 rounded-xl border-border bg-background/60 p-0 shadow-none ring-0">
                <CardContent className="p-4">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-muted-foreground">
                    <span>Today at 10:42 AM</span>
                    <span aria-hidden="true">·</span>
                    <span>Saved to history</span>
                  </div>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <div>
                      <p className="text-[12px] font-medium text-muted-foreground">Original</p>
                      <p className="mt-1 text-[14px] leading-relaxed text-muted-foreground">
                        Could you maybe send over the update when you have a chance?
                      </p>
                    </div>
                    <div className="sm:border-l sm:border-border sm:pl-4">
                      <p className="text-[12px] font-medium text-primary">Result</p>
                      <p className="mt-1 text-[14px] leading-relaxed text-foreground">
                        Please send the update when you have a chance.
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex justify-end border-t border-border pt-2">
                    <VisitButton label="Open this history item" />
                  </div>
                </CardContent>
              </Card>
            </AssistantReply>

            <ChatMessage role="user">Find my space shuttle notes.</ChatMessage>
            <AssistantReply intro="I couldn’t find a matching document.">
              <div className="flex items-center gap-2 rounded-lg border border-border bg-background/60 px-3 py-2.5 text-[13px] text-muted-foreground">
                <Search className="size-4 shrink-0 text-primary" />
                <span>Try another title or topic, or ask me to show your recent documents.</span>
              </div>
            </AssistantReply>
          </div>
        </div>

        <Card className="mx-auto w-full max-w-[850px] gap-0 rounded-xl border-border bg-card p-0 shadow-[0_14px_40px_rgba(0,0,0,0.12)] ring-0">
          <CardContent className="px-3 pb-2 pt-3 sm:px-5 sm:pt-4">
            <Textarea
              aria-label="Message the AI assistant"
              placeholder="Ask about your documents or writing history…"
              className="min-h-[58px] resize-none rounded-lg border border-border bg-background px-3 py-3 text-[15px] leading-relaxed shadow-none focus-visible:border-primary/50 focus-visible:ring-2 focus-visible:ring-primary/15 md:text-[15px]"
            />
            <div className="mt-2 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground">
                <span className="text-[14px] leading-none text-primary">✦</span>
                Review assistant suggestions before saving or sharing.
              </span>
              <Button size="sm" className="h-8 gap-1.5 rounded-md px-3 text-[14px]">
                Send <Send className="size-3" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
