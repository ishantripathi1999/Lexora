import { FileText } from "lucide-react";
import type { RecentDocumentRowProps } from "@/features/home/types";

export default function RecentDocumentRow({
  title,
  response,
  date,
}: RecentDocumentRowProps) {
  return (
    <div className="flex items-center gap-3 rounded-[5px] px-[10px] py-[11px] transition-colors hover:bg-muted">
      <div className="grid h-8 w-[29px] shrink-0 place-items-center rounded-[5px] bg-border text-[15px] text-muted-foreground">
        <FileText size={14} strokeWidth={1.7} />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-semibold text-foreground">
          {title}
        </h3>
        <p className="mt-[3px] truncate text-[12px] text-muted-foreground">
          {response}
        </p>
      </div>
      <time className="shrink-0 text-[12px] text-muted-foreground">{date}</time>
    </div>
  );
}
