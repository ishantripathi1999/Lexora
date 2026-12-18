"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import HistoryDetailDialog from "@/features/history/components/HistoryDetailDialog";
import FilterSelect from "@/components/common/FilterSelect";
import HistoryEntry from "@/features/history/components/HistoryEntry";
import { Search } from "lucide-react";
import NoHistory from "@/features/history/components/NoHistory";
import NoMatchingHistory from "@/features/history/components/NoMatchingHistory";
import { useState, useMemo } from "react";
import type {
  HistoryClientProps,
  HistoryItem,
} from "@/features/history/types";
import { Operation } from "@/types/operation";

const operations: { label: string; value: Operation | "all" }[] = [
  { label: "All operations", value: "all" },
  { label: "Summarize", value: "summarize" },
  { label: "Improve", value: "improveWriting" },
  { label: "Change tone", value: "changeTone" },
  { label: "Generate email", value: "generateEmail" },
  { label: "Translate", value: "translate" },
];

function applyFilters(
  history: HistoryItem[],
  searchValue: string,
  filterValue: Operation | "all",
) {
  const q = searchValue.toLowerCase();
  return history.filter(
    (his) =>
      (filterValue === "all" || his.operation === filterValue) &&
      his.title.toLowerCase().includes(q),
  );
}

export default function HistoryClient({ history }: HistoryClientProps) {
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
  const [dialogData, setDialogData] = useState<HistoryItem>({
    id: "",
    title: "",
    operation: "summarize",
    date: "",
    original: "",
    response: "",
  });
  const [searchValue, setSearchValue] = useState("");
  const [filterValue, setFilterValue] = useState<Operation | "all">("all");

  const filteredHistory = useMemo(
    () => applyFilters(history, searchValue, filterValue),
    [history, searchValue, filterValue],
  );
  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <label className="flex h-[33px] min-w-[220px] flex-1 items-center gap-[7px] rounded-md border border-border bg-card px-[9px] text-muted-foreground sm:flex-none">
          <Search size={14} />
          <Input
            aria-label="Search history"
            placeholder="Search history…"
            className="h-auto w-full rounded-none border-0 bg-transparent p-0 text-[13px] text-foreground shadow-none outline-none placeholder:text-muted-foreground focus-visible:ring-0 sm:w-[190px]"
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </label>
        <FilterSelect
          label="Filter by operation"
          onChange={setFilterValue}
          value={filterValue}
          items={operations}
        />
      </div>
      {history.length === 0 ? (
        <NoHistory />
      ) : filteredHistory.length === 0 ? (
        <NoMatchingHistory />
      ) : (
        <Card className="mt-5 gap-0 rounded-none border-x-0 border-b-0 border-t-border bg-transparent p-0 text-card-foreground shadow-none">
          <CardContent className="p-0">
            {filteredHistory.map((item, index) => (
              <div key={String(item.id)}>
                <HistoryEntry
                  id={item.id}
                  title={item.title}
                  original={item.original}
                  response={item.response}
                  operation={item.operation}
                  date={item.date}
                  setIsDialogOpen={setIsDialogOpen}
                  setDialogData={setDialogData}
                />
                {index < history.length - 1 ? (
                  <Separator className="bg-border" />
                ) : null}
              </div>
            ))}
          </CardContent>
        </Card>
      )}
      <HistoryDetailDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        dialogData={dialogData}
      />
    </>
  );
}
