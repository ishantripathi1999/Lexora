import { ArrowRight, Feather, MousePointer2, WandSparkles } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Feather,
    title: "Bring what you have",
    description: "A rough draft, a few notes, or simply the idea you want to express.",
  },
  {
    number: "02",
    icon: MousePointer2,
    title: "Choose a little help",
    description: "Pick the writing tool and options that fit what you need right now.",
  },
  {
    number: "03",
    icon: WandSparkles,
    title: "Make it your own",
    description: "Review the result, edit it, and save the words you want to keep.",
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="scroll-mt-20 px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-12 max-w-[690px] sm:mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">A simple rhythm</span>
          <h2 className="mt-3 font-heading text-[32px] font-semibold leading-tight tracking-[-1.3px] text-foreground sm:text-[42px] sm:tracking-[-1.8px]">
            From first thought
            <span className="text-primary"> to ready to share.</span>
          </h2>
          <p className="mt-4 max-w-[580px] text-[14px] leading-relaxed text-muted-foreground sm:text-[15px]">
            Lexora gives you a helpful first pass. You stay in charge of every
            word that goes out into the world.
          </p>
        </div>

        <div className="grid overflow-hidden rounded-2xl border border-border bg-card sm:grid-cols-3">
          {steps.map(({ number, icon: Icon, title, description }, index) => (
            <article key={number} className={`relative min-h-[220px] p-6 sm:p-7 ${index < steps.length - 1 ? "border-b border-border sm:border-b-0 sm:border-r" : ""}`}>
              <div className="mb-10 flex items-center justify-between">
                <span className="text-[12px] font-semibold tracking-[0.12em] text-primary">{number}</span>
                <Icon className="size-[19px] text-muted-foreground" strokeWidth={1.7} />
              </div>
              <h3 className="font-heading text-[18px] font-semibold tracking-[-0.35px] text-foreground">{title}</h3>
              <p className="mt-2 max-w-[300px] text-[13px] leading-[1.7] text-muted-foreground">{description}</p>
              {index < steps.length - 1 && <ArrowRight className="absolute bottom-7 right-6 hidden size-4 text-primary/50 sm:block" />}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
