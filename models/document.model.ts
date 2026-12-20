import mongoose from "mongoose";
import type { DocumentRecord } from "@/features/documents/server/types";
import { operationValues } from "@/types/operation";

const documentSchema = new mongoose.Schema<DocumentRecord>(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    response: {
      type: String,
      required: true,
    },
    operation: {
      type: String,
      enum: operationValues,
      required: true,
    },
  },
  { timestamps: true },
);

const Document =
  (mongoose.models.Document as mongoose.Model<DocumentRecord> | undefined) ??
  mongoose.model<DocumentRecord>("Document", documentSchema);
export default Document;
