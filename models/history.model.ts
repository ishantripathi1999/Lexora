import mongoose from "mongoose";
import type { HistoryRecord } from "@/features/history/server/types";
import { operationValues } from "@/types/operation";

const historySchema = new mongoose.Schema<HistoryRecord>(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    original: {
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

const History =
  (mongoose.models.History as mongoose.Model<HistoryRecord> | undefined) ??
  mongoose.model<HistoryRecord>("History", historySchema);
export default History;
