import type { LucideIcon } from "lucide-react";
import type { OperationLabel } from "@/types/operation";

export interface WritingToolCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface RecentDocumentRowProps {
  title: string;
  response: string;
  date: string;
}

export interface RecentActivityItemProps {
  operation: OperationLabel;
  date: string;
  original: string;
  response: string;
}

export interface GreetingProps {
  name: string;
}
