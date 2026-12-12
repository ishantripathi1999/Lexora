import Link from "next/link";
import { ArrowRight, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LandingCallToAction() {
  return (
    <section className="px-5 pb-20 sm:px-8 sm:pb-24 lg:px-10">
      <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[26px] bg-[#343a25] px-6 py-12 text-center text-white sm:px-12 sm:py-16 lg:py-[76px]">
        <div className="pointer-events-none absolute -right-12 -top-24 size-80 rounded-full bg-[#a7ad78]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/4 size-72 rounded-full bg-[#a7ad78]/10 blur-3xl" />
        <div className="relative mx-auto max-w-[660px]">
          <span className="mx-auto mb-5 grid size-11 place-items-center rounded-xl border border-white/15 bg-white/[0.08] text-[#d5d9b6]">
            <Leaf className="size-5" />
          </span>
          <h2 className="font-heading text-[32px] font-semibold leading-tight tracking-[-1.2px] sm:text-[44px] sm:tracking-[-1.8px]">
            Your next good sentence
            <span className="block text-[#d5d9b6]">is closer than you think.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[480px] text-[14px] leading-relaxed text-white/70 sm:text-[15px]">
            Open a fresh page, bring your idea, and find a clearer way to say it.
          </p>
          <Button
            size="lg"
            nativeButton={false}
            className="mt-7 h-11 rounded-xl bg-[#d5d9b6] px-5 font-semibold text-[#25291c] hover:bg-[#e2e5cb]"
            render={<Link href="/signup" />}
          >
            Get started with Lexora <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
      </div>
    </section>
  );
}
