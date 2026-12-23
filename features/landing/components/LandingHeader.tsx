import Link from "next/link";
import { ArrowUpRight, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LandingHeader() {
  return (
    <header className="relative z-10 mx-auto flex w-full max-w-[1240px] items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
      <Link href="/" className="flex flex-col items-start gap-1" aria-label="Lexora home">
        <span className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-[0_5px_18px_rgba(105,114,71,0.2)]">
            <Leaf className="size-[19px]" strokeWidth={2.3} />
          </span>
          <span className="font-heading text-[21px] font-bold tracking-[-0.8px] text-foreground">
            Lexora
          </span>
        </span>
        <span className="pl-[46px] text-[11px] font-medium tracking-[0.01em] text-primary">
          Write Better. Express Smarter.
        </span>
      </Link>

      <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
        <Link className="text-sm text-muted-foreground transition-colors hover:text-foreground" href="#features">
          Features
        </Link>
        <Link className="text-sm text-muted-foreground transition-colors hover:text-foreground" href="#ai-assistant">
          AI Assistant
        </Link>
        <Link className="text-sm text-muted-foreground transition-colors hover:text-foreground" href="#how-it-works">
          How it works
        </Link>
        <Link className="text-sm text-muted-foreground transition-colors hover:text-foreground" href="#workspace-preview">
          The workspace
        </Link>
      </nav>

      <div className="flex items-center gap-2 sm:gap-3">
        <Button
          variant="ghost"
          size="sm"
          nativeButton={false}
          className="px-2.5 text-muted-foreground hover:text-foreground sm:px-3"
          render={<Link href="/signin" />}
        >
          Sign in
        </Button>
        <Button
          size="sm"
          nativeButton={false}
          className="h-9 rounded-lg px-3.5 font-semibold shadow-[0_5px_18px_rgba(105,114,71,0.2)] sm:px-4"
          render={<Link href="/signup" />}
        >
          Get started <ArrowUpRight data-icon="inline-end" />
        </Button>
      </div>
    </header>
  );
}
