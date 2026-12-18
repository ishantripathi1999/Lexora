"use client";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { useState, useEffect, useRef } from "react";
import copyToClipboard from "@/utils/copyToClipboard";
import { toast } from "sonner";
import { updateDocument } from "@/features/documents/actions/document.action";
import type { DocumentEditorProps } from "@/features/documents/types";

export default function DocumentEditor({ title, response, id }: DocumentEditorProps) {
  const [documentTitle, setDocumentTitle] = useState<string>(title);
  const [documentResponse, setDocumentResponse] = useState<string>(response);
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [isDocumentSubmitting, setIsDocumentSubmitting] =
    useState<boolean>(false);
  const [isDocumentSaved, setIsDocumentSaved] = useState<boolean>(true);
  const copyResetTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  async function handleDocumentSubmit() {
    setIsDocumentSubmitting(true);
    try {
      const response = await updateDocument({
        title: documentTitle,
        response: documentResponse,
        id,
      });
      if (response.success) {
        setIsDocumentSaved(true);
        toast.success("Document saved", { position: "top-center" });
      } else {
        throw response.message;
      }
    } catch (error) {
      toast.error("Failed to save document", { position: "top-center" });
    } finally {
      setIsDocumentSubmitting(false);
    }
  }

  useEffect(() => {
    return () => {
      if (copyResetTimeout.current) {
        clearTimeout(copyResetTimeout.current);
      }
    };
  }, []);

  async function handleCopyText() {
    try {
      await copyToClipboard(response);
      setIsCopied(true);
      if (copyResetTimeout.current) {
        clearTimeout(copyResetTimeout.current);
      }
      copyResetTimeout.current = setTimeout(() => {
        setIsCopied(false);
        copyResetTimeout.current = null;
      }, 2000);
    } catch {
      toast.error("Failed to copy", { position: "top-center" });
    }
  }

  return (
    <article className="mx-auto mt-[38px] w-full max-w-[760px]">
      <Input
        aria-label="Document title"
        className="mb-5 h-auto rounded-none border-0 bg-transparent p-0 font-heading text-[35px] font-bold leading-tight tracking-[-1px] text-foreground shadow-none focus-visible:border-b focus-visible:border-[#555a3e] focus-visible:ring-0 md:text-[35px]"
        value={documentTitle}
        onChange={(e) => {
          setDocumentTitle(e.target.value);
          setIsDocumentSaved(false);
        }}
      />
      <Card className="gap-0 overflow-hidden rounded-[10px] border-border bg-card p-0 text-foreground shadow-[0_10px_28px_#0002]">
        <CardHeader className="flex grid-cols-none items-center justify-end gap-3 rounded-none px-[17px] py-[7px]">
          <Button
            type="button"
            variant="outline"
            size="xs"
            className="h-[30px] rounded-md border-border bg-secondary px-[9px] text-[13px] tracking-normal text-foreground hover:bg-muted"
            disabled={isDocumentSubmitting || documentResponse === ""}
            onClick={handleCopyText}
          >
            {isCopied ? <Check size={12} /> : <Copy size={12} />}
            {isCopied ? "Copied" : "Copy"}
          </Button>
          <Button
            type="button"
            size="xs"
            className="h-[30px] rounded-md border border-primary bg-primary px-[9px] text-[13px] font-semibold text-primary-foreground hover:bg-primary/90"
            disabled={
              isDocumentSubmitting || documentResponse === "" || isDocumentSaved
            }
            onClick={handleDocumentSubmit}
          >
            {isDocumentSubmitting && <Spinner data-icon="inline-start" />}
            {isDocumentSaved ? (
              <>
                <Check data-icon="inline-start" />
                Saved
              </>
            ) : (
              "Save"
            )}
          </Button>
        </CardHeader>
        <Separator className="bg-border" />
        <CardContent className="p-0">
          <Textarea
            aria-label="Document content"
            className="min-h-[440px] resize-y rounded-none border-0 bg-transparent px-6 py-[23px] text-base leading-[1.9] text-foreground shadow-none focus-visible:ring-0"
            value={documentResponse}
            onChange={(e) => {
              setDocumentResponse(e.target.value);
              setIsDocumentSaved(false);
            }}
          />
        </CardContent>
      </Card>
    </article>
  );
}
