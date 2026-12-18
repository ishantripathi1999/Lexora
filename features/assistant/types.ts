import * as z from "zod";
import {
  searchDocumentsArgsSchema,
  searchHistoryArgsSchema,
} from "@/features/assistant/server/schemas/toolArguments";

export type SearchDocumentsArgs = z.infer<typeof searchDocumentsArgsSchema>;
export type SearchHistoryArgs = z.infer<typeof searchHistoryArgsSchema>;

