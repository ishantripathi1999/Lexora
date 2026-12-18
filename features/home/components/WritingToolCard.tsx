import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";
import type { WritingToolCardProps } from "@/features/home/types";

export default function WritingToolCard({
  title,
  description,
  icon: Icon,
}: WritingToolCardProps) {
  return (
    <Card className="group/card relative min-h-[176px] cursor-pointer gap-0 overflow-hidden rounded-xl border-border bg-card p-[18px] text-card-foreground shadow-[0_10px_28px_rgba(0,0,0,0.18)] transition duration-200 ease-out before:absolute before:-right-8 before:-top-10 before:size-36 before:rounded-full before:bg-[#a7ad78]/[0.07] before:opacity-70 before:blur-2xl before:content-[''] hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_14px_34px_rgba(0,0,0,0.3),0_0_24px_rgba(167,173,120,0.08)]">
      <CardHeader className="relative z-10 block p-0">
        <div className="mb-5 flex items-start justify-between">
          <div className="grid size-11 place-items-center rounded-xl border border-primary/40 bg-accent text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_5px_16px_rgba(0,0,0,0.18)] transition duration-200 group-hover/card:border-primary/70 group-hover/card:text-primary">
            <Icon size={19} strokeWidth={1.8} />
          </div>
          <ArrowUpRight className="mt-1 size-[17px] text-muted-foreground transition duration-200 group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5 group-hover/card:text-primary" />
        </div>
        <CardTitle className="text-[15px] font-semibold leading-normal tracking-[-0.15px] text-foreground">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="relative z-10 px-0 pt-1.5">
        <CardDescription className="text-[13px] leading-[1.55] text-muted-foreground">
          {description}
        </CardDescription>
      </CardContent>
    </Card>
  );
}
