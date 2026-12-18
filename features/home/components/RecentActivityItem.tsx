import type { RecentActivityItemProps } from "@/features/home/types";

export default function RecentActivityItem({
  operation,
  date,
  original,
  response,
}: RecentActivityItemProps) {
  return (
    <article className="relative flex gap-[10px] py-[10px]">
      <span className="z-[1] mt-0.5 size-[13px] shrink-0 rounded-full border border-primary/50 bg-accent" />
      <div className="min-w-0 flex-1">
        <p className="text-[13px] text-foreground">
          <strong className="font-semibold">{operation}</strong>
        </p>
        <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-muted-foreground">
          <span className="text-primary">Original: </span>
          {original}
        </p>
        <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-muted-foreground">
          <span className="text-primary">Generated: </span>
          {response}
        </p>
        <time className="mt-[3px] block text-[12px] text-muted-foreground">
          {date}
        </time>
      </div>
    </article>
  );
}
