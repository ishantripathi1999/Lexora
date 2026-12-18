import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "sonner";
import { FileText, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import type { DocumentCardProps } from "@/features/documents/types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { deleteDocument } from "../actions/document.action";
import { useState } from "react";
import { Spinner } from "@/components/ui/spinner";

export default function DocumentCard({
  title,
  response,
  date,
  operation,
  id,
}: DocumentCardProps) {
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  async function handleDeleteDocument() {
    setIsDeleting(true);
    try {
      const response = await deleteDocument({ id });
      if (!response.success) {
        toast.error(
          response?.message || "Something went wrong. Please try again",
          { position: "top-center" },
        );
        return;
      }
      toast.success("Document deleted", { position: "top-center" });
    } catch (error) {
      toast.error("Something went wrong. Please try again", {
        position: "top-center",
      });
    } finally {
      setIsDeleting(false);
    }
  }
  return (
    <Card className="relative min-h-[173px] gap-0 rounded-lg border-border bg-card p-[15px] text-card-foreground shadow-none transition duration-[180ms] ease-out hover:-translate-y-0.5 hover:border-primary/60 hover:bg-muted">
      <CardHeader className="pointer-events-none relative z-10 flex grid-cols-none items-center justify-between gap-0 p-0">
        <FileText size={15} className="text-primary" strokeWidth={1.7} />
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                aria-label={`More options for ${title}`}
                className="pointer-events-auto size-[27px] rounded-md text-foreground hover:border hover:border-border hover:bg-muted"
              />
            }
          >
            <MoreHorizontal size={15} />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <Link href={`/documents/${id}`}>
              <DropdownMenuItem
                className="cursor-pointer"
                disabled={isDeleting}
              >
                <Pencil className="size-3.5" />
                Edit
              </DropdownMenuItem>
            </Link>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="text-destructive data-highlighted:bg-destructive/10 data-highlighted:text-destructive cursor-pointer"
              onClick={handleDeleteDocument}
              disabled={isDeleting}
            >
              {isDeleting ? <Spinner /> : <Trash2 className="size-3.5" />}
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <div className="pointer-events-none relative z-10 flex flex-1 flex-col">
        <CardContent className="px-0 pt-[13px]">
          <CardTitle className="mb-1.5 truncate text-sm font-semibold leading-normal">
            {title}
          </CardTitle>
          <p className="line-clamp-3 text-[12px] leading-[1.55] text-muted-foreground">
            {response}
          </p>
        </CardContent>
        <CardFooter className="mt-auto justify-between gap-2 px-0 pt-[15px]">
          <time className="text-[12px] text-muted-foreground">{date}</time>
          <Badge
            variant="outline"
            className="h-auto rounded border-border bg-transparent px-[5px] py-0.5 text-[11px] font-normal text-primary"
          >
            {operation}
          </Badge>
        </CardFooter>
      </div>
    </Card>
  );
}
