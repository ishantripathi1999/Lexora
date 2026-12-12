import Link from "next/link";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProductPreview from "./ProductPreview";

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden px-5 pb-20 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:px-10 lg:pb-28 lg:pt-20">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(105,114,71,0.15),transparent_52%)]" />
      <div className="pointer-events-none absolute left-1/2 top-16 -z-10 h-[480px] w-[900px] -translate-x-1/2 rounded-full border border-primary/[0.07]" />
      <div className="mx-auto grid w-full max-w-[1240px] items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12">
        <div className="mx-auto max-w-[580px] text-center lg:mx-0 lg:text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.06] px-3 py-1.5 text-[11px] font-semibold tracking-[0.02em] text-primary">
            <Sparkles className="size-3.5" />
            Your thoughtful writing companion
          </div>
          <h1 className="font-heading text-[42px] font-semibold leading-[1.08] tracking-[-2.5px] text-foreground sm:text-[56px] sm:tracking-[-3.2px] lg:text-[62px]">
            Make every word
            <span className="mt-1 block text-primary">work harder.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[490px] text-[16px] leading-[1.75] text-muted-foreground sm:text-[18px] lg:mx-0">
            From a rough first thought to a message that feels just right—get a
            little help finding the words, while keeping them yours.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Button
              size="lg"
              nativeButton={false}
              className="h-12 rounded-xl px-5 text-sm font-semibold shadow-[0_8px_24px_rgba(105,114,71,0.22)]"
              render={<Link href="/signup" />}
            >
              Start writing for free <ArrowRight data-icon="inline-end" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              nativeButton={false}
              className="h-12 rounded-xl border-border bg-card/70 px-5 text-sm"
              render={<Link href="#features" />}
            >
              Explore the tools <ArrowDown data-icon="inline-end" />
            </Button>
          </div>
          <p className="mt-4 text-[12px] text-muted-foreground">
            A clear starting point for whatever you need to say.
          </p>
        </div>

        <ProductPreview />
      </div>
    </section>
  );
}
