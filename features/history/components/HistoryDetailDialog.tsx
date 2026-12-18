import { Button } from "@/components/ui/button";
import { Sparkles, Check } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import HistoryDetailCard from "./HistoryDetailCard";
import { toast } from "sonner";
import { createDocument } from "@/features/documents/actions/document.action";
import { useState } from "react";
import { operationLabels } from "@/types/operation";
import type { HistoryDetailDialogProps } from "@/features/history/types";

export default function HistoryDetailDialog({
  open,
  onOpenChange,
  dialogData,
}: HistoryDetailDialogProps) {
  const [isDocumentSubmitting, setIsDocumentSubmitting] =
    useState<boolean>(false);
  const [isDocumentSaved, setIsDocumentSaved] = useState<boolean>(false);

  async function handleDocumentSubmit() {
    setIsDocumentSubmitting(true);
    try {
      const response = await createDocument({
        title: dialogData.title,
        response: dialogData.response,
        operation: dialogData.operation,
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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="flex h-[min(680px,calc(100vh-2rem))] w-[calc(100%-2rem)] max-h-[calc(100vh-2rem)] max-w-[820px] flex-col gap-0 overflow-hidden rounded-xl border border-border bg-card p-0 text-foreground shadow-[0_20px_60px_#0008] ring-0 sm:max-w-[820px]"
      >
        <DialogHeader className="flex flex-row items-center justify-between gap-4 border-b border-border bg-popover px-5 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-accent text-primary shadow-[0_0_20px_rgba(167,173,120,0.08)]">
              <Sparkles size={18} strokeWidth={1.8} />
            </div>
            <div className="min-w-0">
              <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                <DialogTitle className="truncate text-[15px] font-semibold tracking-[-0.15px] text-foreground sm:text-base">
                  {operationLabels[dialogData.operation]}
                </DialogTitle>
                <span className="rounded-full border border-border bg-background px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                  {dialogData.date}
                </span>
              </div>
              <DialogDescription className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
                Review your original input and generated result.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <div className="grid min-h-0 flex-1 grid-rows-2 gap-3 overflow-hidden p-5 sm:grid-cols-2 sm:grid-rows-1">
          <HistoryDetailCard
            label="Original input"
            value={dialogData.original}
          />

          <HistoryDetailCard
            label="Generated result"
            value={dialogData.response}
          />
        </div>
        <Separator className="bg-muted" />
        <DialogFooter className="flex-row flex-wrap justify-end gap-2 px-5 py-3.5">
          <DialogClose
            render={
              <Button
                type="button"
                variant="outline"
                size="xs"
                className="h-8 rounded-md border-border bg-secondary px-3 text-[13px] text-foreground hover:bg-muted"
              />
            }
          >
            Close
          </DialogClose>
          <Button
            type="button"
            size="xs"
            className="h-8 rounded-md border border-primary bg-primary px-3 text-[13px] font-semibold text-primary-foreground hover:bg-primary/90"
            disabled={
              isDocumentSubmitting ||
              isDocumentSaved 
            }
            onClick={handleDocumentSubmit}
          >
            {isDocumentSubmitting && <Spinner data-icon="inline-start" />}
            {isDocumentSaved  ? (
              <>
                <Check data-icon="inline-start" />
                Saved
              </>
            ) : (
              "Save as Document"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
