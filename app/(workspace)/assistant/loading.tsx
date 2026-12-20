import { Skeleton } from "@/components/ui/skeleton";

function MessageSkeleton({ align = "left" }: { align?: "left" | "right" }) {
  const isRight = align === "right";

  return (
    <div className={`flex items-start gap-3 ${isRight ? "justify-end" : ""}`}>
      {!isRight && <Skeleton className="mt-1 size-8 shrink-0 rounded-full" />}
      <div
        className={`w-full max-w-[min(78%,560px)] space-y-2 rounded-2xl border border-border/70 px-4 py-3 ${
          isRight ? "rounded-tr-md bg-muted/35" : "rounded-tl-md bg-card/75"
        }`}
      >
        <Skeleton className="h-3.5 w-full rounded-sm" />
        <Skeleton className="h-3.5 w-[86%] rounded-sm" />
        {!isRight && <Skeleton className="mt-3 h-3.5 w-[58%] rounded-sm" />}
      </div>
      {isRight && <Skeleton className="mt-1 size-8 shrink-0 rounded-full" />}
    </div>
  );
}

export default function AssistantLoading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading assistant"
      className="h-[calc(100dvh-2.5rem)] min-h-[650px] px-3 pb-3 sm:px-5 sm:pb-5"
    >
      <span className="sr-only">Loading assistant</span>
      <section className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-border/80 bg-[radial-gradient(ellipse_at_top_left,color-mix(in_oklch,var(--primary)_7%,transparent),transparent_45%),linear-gradient(145deg,color-mix(in_oklch,var(--card),var(--background)_20%),var(--background))] shadow-[0_24px_70px_rgba(0,0,0,0.14)]">
        <header className="flex items-center gap-3 border-b border-border/80 bg-background/55 px-4 py-3 backdrop-blur-md sm:px-6 sm:py-4">
          <Skeleton className="size-10 shrink-0 rounded-xl" />
          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-5 w-40 max-w-full rounded-sm" />
            <Skeleton className="h-3.5 w-64 max-w-full rounded-sm" />
          </div>
        </header>

        <div className="min-h-0 flex-1 overflow-hidden px-4 py-6 sm:px-7 sm:py-8">
          <div className="mx-auto flex h-full w-full max-w-[900px] flex-col justify-end gap-7 sm:gap-8">
            <MessageSkeleton />
            <MessageSkeleton align="right" />
            <MessageSkeleton />
          </div>
        </div>

        <footer className="border-t border-border/70 bg-background/65 px-3 pb-3 pt-3 backdrop-blur-xl sm:px-6 sm:pb-4 sm:pt-4">
          <div className="mx-auto w-full max-w-[850px]">
            <Skeleton className="h-[78px] w-full rounded-2xl" />
            <div className="mt-2 flex justify-end">
              <Skeleton className="size-9 rounded-xl" />
            </div>
          </div>
        </footer>
      </section>
    </main>
  );
}
