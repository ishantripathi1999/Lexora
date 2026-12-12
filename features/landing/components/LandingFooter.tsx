import Link from "next/link";
import { Leaf } from "lucide-react";

export default function LandingFooter() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-border/70 bg-card/35 px-5 py-11 sm:px-8 sm:py-12 lg:px-10">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 mx-auto h-44 max-w-[760px] bg-[radial-gradient(ellipse_at_top,rgba(105,114,71,0.09),transparent_68%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(167,173,120,0.09),transparent_68%)]" />
      <div className="relative mx-auto flex max-w-[1240px] flex-col items-center text-center">
        <Link
          href="/"
          className="group flex items-center gap-2.5 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
          aria-label="Lexora home"
        >
          <span className="grid size-10 place-items-center rounded-xl border border-primary/25 bg-primary/10 text-primary shadow-[0_6px_20px_rgba(105,114,71,0.12)] transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <Leaf className="size-[19px]" strokeWidth={2.3} />
          </span>
          <span className="font-heading text-[20px] font-bold tracking-[-0.7px] text-foreground">
            Lexora
          </span>
        </Link>
        <p className="mt-3 text-[13px] font-medium tracking-[0.015em] text-primary">
          Write Better. Express Smarter.
        </p>
        <div className="mt-6 flex w-full max-w-[230px] items-center gap-3 text-[11px] text-muted-foreground/75">
          <span className="h-px flex-1 bg-border" />
          <span>© 2026 Lexora</span>
          <span className="h-px flex-1 bg-border" />
        </div>
        <nav
          className="mt-4 flex items-center gap-5 text-[12px] sm:absolute sm:right-0 sm:top-1/2 sm:mt-0 sm:-translate-y-1/2"
          aria-label="Account links"
        >
          <Link
            href="/signin"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className="font-medium text-foreground transition-colors hover:text-primary"
          >
            Create account
          </Link>
        </nav>
      </div>
    </footer>
  );
}
