"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { SettingsSelectProps } from "@/features/settings/types";

export default function SettingsSelect({
  id,
  value,
  options,
  onValueChange,
}: SettingsSelectProps) {
  return (
    <Select
      value={onValueChange ? value : undefined}
      defaultValue={onValueChange ? undefined : value}
      onValueChange={(nextValue) => {
        if (nextValue !== null) onValueChange?.(nextValue);
      }}
    >
      <SelectTrigger
        id={id}
        className="h-9 w-full rounded-md border-input bg-background px-[10px] text-[13px] text-foreground shadow-none"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="border-border bg-popover text-popover-foreground">
        {options.map((option) => (
          <SelectItem key={option} value={option} className="text-sm">
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
