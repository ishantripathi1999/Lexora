import {
  Check,
  ChevronDown,
  FileText,
  Languages,
  Leaf,
  Mail,
  Sparkles,
  WandSparkles,
  Copy,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const operations = [
  { label: "Summarize", icon: FileText },
  { label: "Improve", icon: WandSparkles, active: true },
  { label: "Change tone", icon: Sparkles },
  { label: "Generate email", icon: Mail },
  { label: "Translate", icon: Languages },
];

export default function ProductPreview() {
  return (
    <div
      id="workspace-preview"
      className="relative mx-auto w-full max-w-[900px] scroll-mt-24"
    >
      <div className="absolute -inset-7 rounded-[36px] bg-primary/[0.13] blur-3xl sm:-inset-10" />
      <div className="relative overflow-hidden rounded-[22px] border border-border/80 bg-card shadow-[0_35px_100px_rgba(36,37,31,0.17)] dark:shadow-[0_35px_100px_rgba(0,0,0,0.4)]">
        <div className="flex items-center justify-between border-b border-border/80 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2.5">
            <span className="grid size-7 place-items-center rounded-lg bg-primary/10 text-primary">
              <Leaf className="size-4" />
            </span>
            <span className="text-[12px] font-semibold text-foreground">Lexora</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-[#d88d83]" />
            <span className="size-2 rounded-full bg-[#dbb96f]" />
            <span className="size-2 rounded-full bg-[#8eaa76]" />
          </div>
        </div>

        <div className="p-3.5 sm:p-5">
        <div className="mb-4 flex items-center justify-between gap-3 px-1">
          <div>
            <h2 className="font-heading text-[18px] font-semibold tracking-[-0.45px] text-foreground">
              New writing
            </h2>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              Choose a tool, shape your words, keep what works.
            </p>
          </div>
          <span className="hidden items-center gap-1.5 rounded-full border border-primary/20 bg-primary/[0.06] px-2.5 py-1.5 text-[10px] font-medium text-primary sm:inline-flex">
            <Sparkles className="size-3" /> Your writing workspace
          </span>
        </div>

        <div className="grid items-stretch gap-3 min-[680px]:grid-cols-2">
          <section className="flex min-w-0 flex-col overflow-hidden rounded-[12px] border border-border bg-card shadow-[0_24px_70px_rgba(36,37,31,0.13)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.3)]">
            <div className="border-b border-border px-3.5 py-3">
              <h3 className="text-[12px] font-semibold text-foreground">Your draft</h3>
              <p className="mt-0.5 text-[10px] text-muted-foreground">
                Start with a thought, rough notes, or a full draft.
              </p>
            </div>
            <div className="border-b border-border px-2.5 py-2">
              <div className="flex flex-wrap gap-1">
                {operations.map(({ label, icon: Icon, active }) => (
                  <span
                    key={label}
                    className={`inline-flex h-[25px] items-center gap-1 rounded-[5px] border px-1.5 text-[9px] font-medium ${
                      active
                        ? "border-primary/60 bg-accent text-accent-foreground"
                        : "border-transparent text-muted-foreground"
                    }`}
                  >
                    <Icon className="size-3" />
                    {label}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 border-b border-border bg-card px-2.5 py-2">
              <span className="mr-0.5 text-[9px] text-muted-foreground">Options</span>
              <span className="text-[10px] text-muted-foreground">Focus</span>
              <span className="inline-flex items-center gap-2 rounded-[5px] border border-border bg-muted px-2 py-1.5 text-[10px] text-foreground">
                Professional polish <ChevronDown className="size-3 text-muted-foreground" />
              </span>
            </div>
            <div className="min-h-[150px] flex-1 px-3.5 py-3 text-[11px] leading-[1.75] text-foreground sm:min-h-[165px]">
              <p>
                hey so the report isnt done yet, got stuck waiting on the sales
                numbers and they only came today. i think i can send it friday
                maybe? sorry for the delay
              </p>
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-border px-2.5 py-2">
              <span className="text-[9px] text-muted-foreground">31 words · 153 characters</span>
              <Button
                type="button"
                size="xs"
                className="h-[30px] rounded-md border border-primary bg-primary px-[9px] text-[13px] font-semibold text-primary-foreground hover:bg-primary/90"
              >
                <Sparkles size={12} />
                Generate
              </Button>
            </div>
          </section>

          <section className="flex min-w-0 flex-col overflow-hidden rounded-[12px] border border-border bg-card shadow-[0_24px_70px_rgba(36,37,31,0.13)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.3)]">
            <div className="border-b border-border px-3.5 py-3">
              <h3 className="text-[12px] font-semibold text-foreground">Lexora result</h3>
              <p className="mt-0.5 text-[10px] text-muted-foreground">
                A first pass, ready for your judgment.
              </p>
            </div>
            <div className="flex flex-1 whitespace-pre-wrap px-3.5 py-3 text-[11px] leading-[1.8] text-foreground">
              Hi, a quick update on the report. I was waiting on the sales
              figures, which arrived today, so I now expect to send it by
              Friday. Sorry for the delay, and thank you for your patience.
            </div>
            <div className="flex flex-wrap items-center gap-1.5 border-t border-border px-2.5 py-2">
              <Button
                type="button"
                variant="outline"
                size="xs"
                className="h-[25px] rounded-md border-border bg-secondary px-2 text-[10px]"
              >
                <Copy className="size-3" /> Copy
              </Button>
              <span className="flex-1" />
              <Button
                type="button"
                variant="outline"
                size="xs"
                className="h-[25px] rounded-md border-border bg-secondary px-2 text-[10px]"
              >
                Replace draft
              </Button>
              <Button
                type="button"
                size="xs"
                className="h-[25px] rounded-md px-2 text-[10px]"
              >
                <Check className="size-3" /> Save
              </Button>
            </div>
          </section>
        </div>
        </div>
      </div>
    </div>
  );
}
