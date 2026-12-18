"use client";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
import type { GreetingProps } from "@/features/home/types";

function getGreeting(hour: number) {
  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 17) return "Good afternoon";
  return "Good evening";
}

export default function Greeting({ name }: GreetingProps) {
  const [now, setNow] = useState<dayjs.Dayjs | null>(null);
  useEffect(() => setNow(dayjs()), []);

  return (
    <>
      <p className="mb-2 text-[13px] tracking-[0.2px] text-muted-foreground">
        {now ? now.format("dddd, MMMM D") : "\u00A0"}
      </p>
      <h1 className="mb-[7px] font-heading text-[30px] font-semibold leading-tight tracking-[-0.8px] text-foreground">
        {now ? `${getGreeting(now.hour())}, ${name}` : `Hello, ${name}`}
      </h1>
    </>
  );
}
