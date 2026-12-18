import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { SelectDropdownProps } from "@/features/write/types";
export default function SelectDropdown({
  label,
  options,
  optionValue,
  optionKey,
  handleSelectedOptionsChange,
}: SelectDropdownProps) {
  return (
    <label className="flex items-center gap-2">
      <span className="text-[12px] text-muted-foreground">{label}</span>
      <Select
        defaultValue={options[0]}
        value={optionValue}
        onValueChange={(value) =>
          handleSelectedOptionsChange(optionKey, value || "")
        }
      >
        <SelectTrigger
          size="sm"
          className="h-[27px] min-w-[88px] rounded-[5px] border-border bg-muted px-2 py-0 text-[12px] text-foreground shadow-none hover:bg-muted"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="rounded-md border-border bg-muted text-foreground">
          {options.map((option) => (
            <SelectItem
              key={option}
              value={option}
              className="rounded-sm text-sm"
            >
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </label>
  );
}
