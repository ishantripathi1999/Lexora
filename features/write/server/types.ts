import type * as z from "zod";
import type {
  inputSchema,
  outputSchema,
} from "@/features/write/server/schemas/generate.schema";

export type GenerateInput = z.infer<typeof inputSchema>;
export type GenerateOutput = z.infer<typeof outputSchema>;
