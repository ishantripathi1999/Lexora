"use client";
import { Grid2X2, List, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import FilterSelect from "@/components/common/FilterSelect";
import DocumentCard from "@/features/documents/components/DocumentCard";
import NoDocuments from "@/features/documents/components/NoDocuments";
import NoMatchingDocuments from "@/features/documents/components/NoMatchingDocuments";
import { operationLabels, Operation } from "@/types/operation";
import { Document } from "../types";
import { useState, useMemo } from "react";

interface DocumentClientProps {
  documents: Document[];
}

const operations: { label: string; value: Operation | "all" }[] = [
  { label: "All operations", value: "all" },
  { label: "Summarize", value: "summarize" },
  { label: "Improve", value: "improveWriting" },
  { label: "Change tone", value: "changeTone" },
  { label: "Generate email", value: "generateEmail" },
  { label: "Translate", value: "translate" },
];

function applyFilters(
  documents: Document[],
  searchValue: string,
  filterValue: Operation | "all",
) {
  const q = searchValue.toLowerCase();
  return documents.filter(
    (doc) =>
      (filterValue === "all" || doc.operation === filterValue) &&
      doc.title.toLowerCase().includes(q),
  );
}

export default function DocumentsClient({ documents }: DocumentClientProps) {
  const [searchValue, setSearchValue] = useState("");
  const [filterValue, setFilterValue] = useState<Operation | "all">("all");
  const [isGridView, setIsGridView] = useState(true);

  const filteredDocuments = useMemo(
    () => applyFilters(documents, searchValue, filterValue),
    [documents, searchValue, filterValue],
  );

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <label className="flex h-[33px] min-w-[220px] flex-1 items-center gap-[7px] rounded-md border border-border bg-card px-[9px] text-muted-foreground sm:flex-none">
          <Search size={14} />
          <Input
            aria-label="Search documents"
            placeholder="Search documents…"
            className="h-auto w-full rounded-none border-0 bg-transparent p-0 text-[13px] text-foreground shadow-none outline-none placeholder:text-muted-foreground focus-visible:ring-0 sm:w-[190px]"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </label>
        <FilterSelect
          label="Filter by operation"
          onChange={setFilterValue}
          value={filterValue}
          items={operations}
        />
        <div className="flex h-[33px] items-center rounded-md border border-border bg-card p-0.5">
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            aria-label="Grid view"
            className={`size-6 rounded-[4px] ${isGridView ? "bg-accent text-accent-foreground" : "text-muted-foreground"} `}
            onClick={() => setIsGridView(true)}
          >
            <Grid2X2 size={13} />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            aria-label="List view"
            className={`size-6 rounded-[4px] ${!isGridView ? "bg-accent text-accent-foreground" : "text-muted-foreground"} hover:bg-accent`}
            onClick={() => setIsGridView(false)}
          >
            <List size={14} />
          </Button>
        </div>
      </div>
      {documents.length === 0 ? (
        <NoDocuments />
      ) : filteredDocuments.length === 0 ? (
        <NoMatchingDocuments />
      ) : (
        <section
          aria-label="Documents"
          className={`mt-[17px] ${isGridView ? "grid grid-cols-1 gap-[13px] sm:grid-cols-2 xl:grid-cols-3" : ""}`}
        >
          {filteredDocuments.map((document) => (
            <DocumentCard
              key={document.id}
              title={document.title}
              response={document.response}
              operation={operationLabels[document.operation]}
              date={document.date}
              id={String(document.id)}
            />
          ))}
        </section>
      )}
    </>
  );
}
