"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import copyToClipboard from "@/utils/copyToClipboard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { HistoryDetailCardProps } from "@/features/history/types";

export default function HistoryDetailCard({
  label,
  value,
}: HistoryDetailCardProps) {
  const [isCopied, setIsCopied] = useState(false);
  const copyResetTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyResetTimeout.current) clearTimeout(copyResetTimeout.current);
    };
  }, []);

  async function handleCopy() {
    try {
      await copyToClipboard(value);
      setIsCopied(true);
      if (copyResetTimeout.current) clearTimeout(copyResetTimeout.current);
      copyResetTimeout.current = setTimeout(() => {
        setIsCopied(false);
        copyResetTimeout.current = null;
      }, 2000);
    } catch {
      toast.error("Failed to copy", { position: "top-center" });
    }
  }

  return (
    <Card className="flex h-full min-h-0 flex-col gap-0 overflow-hidden rounded-md border-border bg-card p-0 text-card-foreground shadow-none">
      <CardHeader className="flex grid-cols-none flex-row items-center justify-between gap-2 p-3.5 pb-0">
        <h3 className="text-[12px] font-medium uppercase tracking-[0.6px] text-muted-foreground">
          {label}
        </h3>
        <Button
          type="button"
          variant="ghost"
          size="xs"
          aria-label={isCopied ? `${label} copied` : `Copy ${label.toLowerCase()}`}
          className="h-7 shrink-0 gap-1.5 rounded-md px-2 text-[11px] text-muted-foreground hover:bg-muted hover:text-primary"
          onClick={handleCopy}
        >
          {isCopied ? <Check /> : <Copy />}
          {isCopied ? "Copied" : "Copy"}
        </Button>
      </CardHeader>
      <CardContent className="min-h-0 flex-1 overflow-y-auto px-3.5 pb-3.5 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <p className="whitespace-pre-wrap text-[14px] leading-[1.7] text-foreground">
          {value}
        </p>
      </CardContent>
    </Card>
  );
}
