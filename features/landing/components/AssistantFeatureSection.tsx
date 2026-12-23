import { ArrowUpRight } from "lucide-react";
import AssistantMark from "@/components/common/AssistantMark";

export default function AssistantFeatureSection() {
  return (
    <section
      id="ai-assistant"
      className="scroll-mt-20 border-b border-border/70 bg-background px-5 py-20 sm:px-8 sm:py-24 lg:px-10"
    >
      <div className="mx-auto grid max-w-[1120px] items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div>
          <AssistantMark className="mb-5 size-14 rounded-2xl text-2xl shadow-[0_0_30px_color-mix(in_oklch,var(--primary)_25%,transparent)]" />
          <span className="text-sm font-bold uppercase tracking-[0.18em] text-primary">
            AI Assistant
          </span>
          <h2 className="mt-3 font-heading text-[32px] font-semibold leading-tight tracking-[-1.3px] text-foreground sm:text-[40px]">
            Your documents and history, <span className="text-primary">in conversation.</span>
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            Find a saved document, revisit your writing history, or ask Lexora
            to bring the right piece of work back into view.
          </p>
        </div>

        <div className="rounded-2xl border border-border/80 bg-card/60 p-3 shadow-[0_20px_55px_rgba(36,37,31,0.08)] sm:p-5">
          <div className="mx-auto max-w-[620px] overflow-hidden rounded-xl border border-border bg-background shadow-sm">
            <header className="flex items-center gap-2.5 border-b border-border px-4 py-3">
              <AssistantMark className="size-8 rounded-lg text-base shadow-none" />
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Lexora Assistant
                </p>
                <p className="text-[11px] text-muted-foreground">
                  Your writing, within reach
                </p>
              </div>
            </header>
            <div className="space-y-5 px-4 py-5 sm:px-5">
              <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-primary px-4 py-3 text-[13px] leading-relaxed text-primary-foreground">
                Find my latest notes about React Server Components.
              </div>
              <div className="flex max-w-[92%] gap-3">
                <AssistantMark className="size-10 rounded-full text-xl shadow-none" />
                <div className="min-w-0 flex-1 pt-0.5">
                  <p className="text-[13px] leading-relaxed text-foreground">
                    I found a recent document that looks relevant:
                  </p>
                  <div className="mt-2 rounded-xl border border-border bg-card px-3.5 py-3">
                    <p className="text-[13px] font-semibold text-foreground">
                      React Server Components — Notes
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      A quick guide to server rendering, streaming UI, and
                      passing data to client components…
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="border-t border-border p-3">
              <div className="flex items-center justify-between rounded-xl border border-border bg-input px-3.5 py-2.5 text-xs text-muted-foreground">
                <span>Ask about your writing…</span>
                <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
                  <ArrowUpRight className="size-4" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
