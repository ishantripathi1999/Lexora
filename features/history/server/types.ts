import type { Types } from "mongoose";
import type { Operation } from "@/types/operation";

export interface HistoryRecord {
  user: Types.ObjectId;
  title: string;
  original: string;
  response: string;
  operation: Operation;
  createdAt: Date;
  updatedAt: Date;
}
