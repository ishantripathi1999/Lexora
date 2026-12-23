import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock3, FileText } from "lucide-react";
import { operationLabels } from "@/types/operation";
import type { Operation } from "@/types/operation";
import { formatDate } from "@/utils/formatDate";

export type DocumentDetailsProps = {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  operation: Operation;
  content: string;
};

export default function DocumentDetails({
  id,
  title,
  createdAt,
  updatedAt,
  operation,
  content,
}: DocumentDetailsProps) {
  return (
    <section className="my-3 w-full max-w-[620px] overflow-hidden rounded-xl border border-border bg-background/70">
      <header className="flex items-start gap-3 border-b border-border px-4 py-3.5">
        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
          <FileText className="size-[18px]" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="break-words text-sm font-semibold leading-snug text-foreground">
            {title}
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-[10px] font-medium text-primary">
              {operationLabels[operation]}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-[10px] text-muted-foreground">
              <CalendarDays className="size-3 text-primary" />
              {formatDate(createdAt)}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-[10px] text-muted-foreground">
              <Clock3 className="size-3 text-primary" />
              {formatDate(updatedAt)}
            </span>
          </div>
        </div>
        <Link
          href={`/documents/${id}`}
          aria-label={`Open ${title}`}
          title="Open document"
          className="grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:border-primary/30 hover:bg-primary/10 hover:text-primary"
        >
          <ArrowUpRight className="size-4" />
        </Link>
      </header>

      <div className="px-4 py-3">
        <p className="mb-2 text-[11px] font-medium text-muted-foreground">
          Document content
        </p>
        <div className="h-40 overflow-y-auto whitespace-pre-wrap pr-2 text-xs leading-relaxed text-foreground [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {content}
        </div>
      </div>
    </section>
  );
}
