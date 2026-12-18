import type { Dispatch, SetStateAction } from "react";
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

export interface HistoryItem {
  id: string;
  title: string;
  operation: Operation;
  date: string;
  original: string;
  response: string;
}

export interface HistoryEntryProps extends HistoryItem {
  setIsDialogOpen: Dispatch<SetStateAction<boolean>>;
  setDialogData: Dispatch<SetStateAction<HistoryItem>>;
}

export interface HistoryDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  dialogData: HistoryItem;
}

export interface HistoryClientProps {
  history: HistoryItem[];
}

export interface HistoryDetailCardProps {
  label: string;
  value: string;
}
