import type * as z from "zod";
import type { Types } from "mongoose";
import type { Operation } from "@/types/operation";
import type {
  createDocumentSchema,
  deleteDocumentSchema,
  updateDocumentSchema,
} from "@/features/documents/server/schemas";

export interface DocumentRecord {
  user: Types.ObjectId;
  title: string;
  response: string;
  operation: Operation;
  createdAt: Date;
  updatedAt: Date;
}

export type CreateDocumentInput = z.infer<typeof createDocumentSchema>;
export type UpdateDocumentInput = z.infer<typeof updateDocumentSchema>;
export type DeleteDocumentInput = z.infer<typeof deleteDocumentSchema>;
