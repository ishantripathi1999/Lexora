import Link from "next/link";
import { ArrowUpRight, Clock3, FileText } from "lucide-react";
import type { AssistantListItem } from "@/features/assistant/types";

type DataListProps = {
  type: "document_list" | "history_list";
  items: AssistantListItem[];
};

export default function DataList({ type, items }: DataListProps) {
  const isDocumentList = type === "document_list";

  return (
    <div className="my-3 divide-y divide-border rounded-xl border border-border bg-background/60 px-3">
      {items.map((item) => (
        <div key={item.id} className="flex items-center gap-3 py-2.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
            {isDocumentList ? (
              <FileText className="size-4" />
            ) : (
              <Clock3 className="size-4" />
            )}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[14px] font-medium text-foreground">
              {item.title}
            </p>
            {"date" in item && (
              <p className="mt-0.5 flex items-center gap-1 text-[11px] text-muted-foreground">
                <Clock3 className="size-3" /> {item.date}
              </p>
            )}
            <p className="line-clamp-1 text-[13px] leading-relaxed text-muted-foreground">
              {item.response}
            </p>
          </div>

          <Link
            href={
              isDocumentList
                ? `/documents/${item.id}`
                : `/history?openHistoryId=${item.id}`
            }
            aria-label={`Open ${item.title}`}
            className="grid size-8 shrink-0 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
          >
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      ))}
    </div>
  );
}
