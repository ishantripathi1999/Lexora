export default function AssistantMark({ className = "" }: { className?: string }) {
  return (
    <span className={`grid size-9 shrink-0 place-items-center rounded-xl bg-primary/15 text-[18px] font-semibold leading-none text-primary shadow-[0_0_24px_color-mix(in_oklch,var(--primary)_18%,transparent)] ${className}`}>
      ✦
    </span>
  );
}
