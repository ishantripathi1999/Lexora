"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import DraftEditor from "@/features/write/components/DraftEditor";
import LexoraResult from "@/features/write/components/LexoraResult";
import type { WriteResult } from "@/features/write/types";

export default function WritePage() {
  const [draftText, setDraftText] = useState<string>("");
  const [result, setResult] = useState<WriteResult>({
    resultText: "",
    resultTitle: "",
    operation: "summarize",
  });
  const [isResultGenerating, setIsResultGenerating] = useState<boolean>(false);
  const [isDocumentSubmitting, setIsDocumentSubmitting] =
    useState<boolean>(false);
  const [isDocumentSaved, setIsDocumentSaved] = useState<boolean>(false);
  const searchParams = useSearchParams();
  const defaultOperation = searchParams.get("tool") || "summarize";

  return (
    <div className="w-full max-w-[1500px] px-5 pb-[50px] pt-6 sm:px-7 lg:px-[34px]">
      <header className="mb-5 flex items-center gap-[13px]">
        <div>
          <h1 className="font-heading text-[22px] font-semibold tracking-[-0.5px] text-foreground">
            New writing
          </h1>
          <p className="text-[13px] text-muted-foreground">
            Choose a tool, shape your words, keep what works.
          </p>
        </div>
      </header>
      <div className="grid grid-cols-1 items-stretch gap-[15px] min-[850px]:grid-cols-2">
        <DraftEditor
          draftText={draftText}
          setDraftText={setDraftText}
          setResult={setResult}
          setIsResultGenerating={setIsResultGenerating}
          isResultGenerating={isResultGenerating}
          isDocumentSubmitting={isDocumentSubmitting}
          setIsDocumentSaved={setIsDocumentSaved}
          defaultOperation={defaultOperation}
        />
        <LexoraResult
          result={result}
          isResultGenerating={isResultGenerating}
          isDocumentSubmitting={isDocumentSubmitting}
          setIsDocumentSubmitting={setIsDocumentSubmitting}
          setDraftText={setDraftText}
          isDocumentSaved={isDocumentSaved}
          setIsDocumentSaved={setIsDocumentSaved}
        />
      </div>
    </div>
  );
}
