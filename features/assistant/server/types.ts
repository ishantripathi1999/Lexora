import * as z from "zod";
import { searchDocumentsArgsSchema, searchHistoryArgsSchema } from "./schema";

export type SearchDocumentsArgs = z.infer<typeof searchDocumentsArgsSchema>;
export type SearchHistoryArgs = z.infer<typeof searchHistoryArgsSchema>;

