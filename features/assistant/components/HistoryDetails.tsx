import Link from "next/link";
import { ArrowUpRight, CalendarDays, History, Sparkles } from "lucide-react";
import { operationLabels } from "@/types/operation";
import type { Operation } from "@/types/operation";
import { formatDate } from "@/utils/formatDate";

export type HistoryDetailsProps = {
  id: string;
  title: string;
  original: string;
  response: string;
  operation: Operation;
  createdAt: string;
};

export default function HistoryDetails({
  id,
  title,
  original,
  response,
  operation,
  createdAt,
}: HistoryDetailsProps) {
  return (
    <section className="my-3 w-full max-w-[620px] overflow-hidden rounded-xl border border-border bg-background/70">
      <header className="flex items-start gap-3 border-b border-border px-4 py-3.5">
        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
          <History className="size-[18px]" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="break-words text-sm font-semibold leading-snug text-foreground">{title}</h3>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-[10px] font-medium text-primary"><Sparkles className="size-3" />{operationLabels[operation]}</span>
            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-[10px] text-muted-foreground"><CalendarDays className="size-3 text-primary" />{formatDate(createdAt)}</span>
          </div>
        </div>
        <Link
          href={`/history?openHistoryId=${id}`}
          aria-label={`Open history: ${title}`}
          title="Open history"
          className="grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:border-primary/30 hover:bg-primary/10 hover:text-primary"
        >
          <ArrowUpRight className="size-4" />
        </Link>
      </header>
      <div className="grid gap-3 p-3 sm:grid-cols-2 sm:p-4">
        <section className="min-w-0 rounded-xl border border-border bg-card/70 p-3">
          <h4 className="mb-2 flex items-center gap-2 text-[11px] font-semibold text-foreground"><span className="size-1.5 rounded-full bg-muted-foreground" />Original input</h4>
          <div className="h-40 overflow-y-auto whitespace-pre-wrap rounded-lg bg-background/80 p-3 text-xs leading-relaxed text-muted-foreground [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">{original}</div>
        </section>
        <section className="min-w-0 rounded-xl border border-primary/15 bg-primary/[0.035] p-3">
          <h4 className="mb-2 flex items-center gap-2 text-[11px] font-semibold text-foreground"><span className="size-1.5 rounded-full bg-primary" />Generated response</h4>
          <div className="h-40 overflow-y-auto whitespace-pre-wrap rounded-lg border border-border/70 bg-background/80 p-3 text-xs leading-relaxed text-foreground [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">{response}</div>
        </section>
      </div>
    </section>
  );
}
