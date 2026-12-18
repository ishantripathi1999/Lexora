import type { Types } from "mongoose";
import type { Operation, OperationLabel } from "@/types/operation";

export interface DocumentRecord {
  user: Types.ObjectId;
  title: string;
  response: string;
  operation: Operation;
  createdAt: Date;
  updatedAt: Date;
}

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

export interface CreateDocumentInput {
  title: string;
  response: string;
  operation: Operation;
}

export interface UpdateDocumentInput {
  title: string;
  response: string;
  id: string;
}

export interface DeleteDocumentInput {
  id: string;
}
