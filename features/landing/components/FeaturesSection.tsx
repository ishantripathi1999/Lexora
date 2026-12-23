import {
  FileText,
  Languages,
  Mail,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: FileText,
    title: "Get to the point",
    tool: "Summarize",
    description: "Turn long notes and dense text into a clear, useful summary.",
  },
  {
    icon: WandSparkles,
    title: "Make it clearer",
    tool: "Improve writing",
    description: "Smooth out grammar, structure, and flow without losing your meaning.",
  },
  {
    icon: Sparkles,
    title: "Find your tone",
    tool: "Change tone",
    description: "Shape a message to sound professional, friendly, confident, or more.",
  },
  {
    icon: Mail,
    title: "Start the email",
    tool: "Generate email",
    description: "Give a few details and get a thoughtful draft to make your own.",
  },
  {
    icon: Languages,
    title: "Cross language gaps",
    tool: "Translate",
    description: "Translate your words while keeping the original idea in focus.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="scroll-mt-20 border-y border-border/70 bg-card/45 px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
      <div className="mx-auto max-w-[1240px]">
        <div className="mx-auto mb-12 max-w-[640px] text-center sm:mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">A tool for every thought</span>
          <h2 className="mt-3 font-heading text-[32px] font-semibold leading-tight tracking-[-1.3px] text-foreground sm:text-[42px] sm:tracking-[-1.8px]">
            Less staring at the page.
            <span className="block text-primary">More saying what you mean.</span>
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            Small, practical ways to move your writing forward—whether you have
            a full draft or just a starting thought.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {features.map(({ icon: Icon, title, tool, description }, index) => (
            <Card
              key={tool}
              className={`group/card relative min-h-[220px] gap-0 overflow-hidden rounded-2xl border-border/80 bg-background p-5 shadow-none transition duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_16px_38px_rgba(36,37,31,0.08)] ${index === 3 ? "lg:col-span-1" : ""}`}
            >
              <CardContent className="flex h-full flex-col p-0">
                <span className="mb-7 grid size-11 place-items-center rounded-xl border border-primary/15 bg-primary/[0.08] text-primary transition-colors group-hover/card:bg-primary group-hover/card:text-primary-foreground">
                  <Icon className="size-[19px]" strokeWidth={1.8} />
                </span>
                <span className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-primary/90">{tool}</span>
                <h3 className="font-heading text-[16px] font-semibold tracking-[-0.25px] text-foreground">{title}</h3>
                <p className="mt-2 text-[13px] leading-[1.65] text-muted-foreground">{description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
}
