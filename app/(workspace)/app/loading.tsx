import { Skeleton } from "@/components/ui/skeleton";

function WritingToolSkeleton() {
  return (
    <div className="min-h-[142px] rounded-lg border border-border bg-card p-[15px]">
      <Skeleton className="mb-[13px] size-[30px] rounded-[7px]" />
      <Skeleton className="h-4 w-28 rounded-sm" />
      <Skeleton className="mt-2 h-3.5 w-full rounded-sm" />
      <Skeleton className="mt-1 h-3.5 w-3/4 rounded-sm" />
    </div>
  );
}

function RecentDocumentSkeleton() {
  return (
    <div className="flex items-center gap-3 rounded-[5px] px-[10px] py-[11px]">
      <Skeleton className="h-8 w-[29px] shrink-0 rounded-[5px]" />
      <div className="min-w-0 flex-1 space-y-1.5">
        <Skeleton className="h-3.5 w-2/3 rounded-sm" />
        <Skeleton className="h-3 w-full rounded-sm" />
      </div>
      <Skeleton className="h-3 w-12 shrink-0 rounded-sm" />
    </div>
  );
}

function RecentActivitySkeleton() {
  return (
    <div className="relative flex gap-[10px] py-[10px]">
      <Skeleton className="z-[1] mt-0.5 size-[13px] shrink-0 rounded-full" />
      <div className="flex-1 space-y-1.5">
        <Skeleton className="h-3.5 w-[90%] rounded-sm" />
        <Skeleton className="h-3 w-28 rounded-sm" />
      </div>
    </div>
  );
}

export default function HomePageSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading home page"
      className="w-full px-5 pb-[72px] pt-[37px] sm:px-8 lg:px-[42px]"
    >
      <span className="sr-only">Loading home page</span>
      <header className="mb-7 flex items-start justify-between gap-5 pb-[2px]">
        <div className="space-y-2">
          <Skeleton className="h-3.5 w-36 rounded-sm" />
          <Skeleton className="h-9 w-64 max-w-full rounded-sm" />
          <Skeleton className="h-4 w-80 max-w-full rounded-sm" />
        </div>
        <Skeleton className="h-9 w-[116px] shrink-0 rounded-md" />
      </header>

      <section className="mb-[33px]">
        <Skeleton className="mb-3 h-5 w-[220px] rounded-sm" />
        <div className="grid grid-cols-1 gap-[13px] sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
          {Array.from({ length: 5 }, (_, index) => (
            <WritingToolSkeleton key={index} />
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-9 lg:grid-cols-[minmax(0,1.55fr)_minmax(240px,0.8fr)]">
        <section>
          <Skeleton className="mb-3 h-5 w-[145px] rounded-sm" />
          <div>
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index}>
                <RecentDocumentSkeleton />
                {index < 3 && <div className="h-px bg-border" />}
              </div>
            ))}
          </div>
        </section>

        <section>
          <Skeleton className="mb-3 h-5 w-[130px] rounded-sm" />
          <div className="relative px-0 py-1 before:absolute before:bottom-[18px] before:left-[6px] before:top-[24px] before:border-l before:border-border">
            {Array.from({ length: 3 }, (_, index) => (
              <RecentActivitySkeleton key={index} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
