export default function NoChatHistory() {
  return (
    <div className="flex min-h-full items-center justify-center px-6 py-12 text-center">
      <div className="flex max-w-md flex-col items-center">
        <div className="mb-5 flex size-14 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-3xl text-primary shadow-[0_0_36px_-14px_var(--primary)]">
          ✦
        </div>
        <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
          Ready when you are
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Ask Lexora about your saved documents or writing history to get
          started.
        </p>
      </div>
    </div>
  );
}
