import type { Operation, OperationLabel } from "@/types/operation";

export interface DocumentCardProps {
  title: string;
  response: string;
  date: string;
  operation: OperationLabel;
  id: string;
}

export type Document = Omit<DocumentCardProps, "operation"> & {
  operation: Operation;
};

export interface DocumentEditorProps {
  title: string;
  response: string;
  id: string;
}

export interface DocumentPageProps {
  params: Promise<{ documentId: string }>;
}
