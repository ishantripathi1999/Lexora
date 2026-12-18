import { operationLabels } from "@/types/operation";
import type { HistoryEntryProps } from "@/features/history/types";

export default function HistoryEntry({
  id,
  title,
  operation,
  date,
  original,
  response,
  setIsDialogOpen,
  setDialogData,
}: HistoryEntryProps) {
  return (
    <div
      className="grid grid-cols-[minmax(100px,125px)_minmax(0,1fr)_30px] items-start gap-3 px-2 py-4 transition-colors hover:bg-card sm:gap-[17px] cursor-pointer"
      onClick={() => {
        setIsDialogOpen(true);
        setDialogData({
          id,
          operation,
          title,
          original,
          response,
          date,
        });
      }}
    >
      <div>
        <h2 className="text-[13px] font-semibold text-primary">
          {operationLabels[operation]}
        </h2>
        <time className="mt-[5px] block text-[12px] text-muted-foreground">{date}</time>
      </div>
      <div className="min-w-0 text-[13px] leading-[1.55] text-foreground">
        <p className="line-clamp-2">
          <strong className="font-medium text-muted-foreground">Original</strong>
          <span> · {original}</span>
        </p>
        <p className="mt-[5px] line-clamp-2 text-muted-foreground">
          <strong className="font-medium text-muted-foreground">Response</strong>
          <span> · {response}</span>
        </p>
      </div>
    </div>
  );
}
