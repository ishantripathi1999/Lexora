import * as z from "zod";
import { operationValues } from "@/types/operation";

const searchDocumentsArgsSchema = z
  .object({
    user: z.string(),
    
    query: z.string().trim().min(1).optional(),

    operation: z.array(z.enum(operationValues)).optional(),

    fromDate: z.iso.date().optional(),

    toDate: z.iso.date().optional(),

    sortBy: z.enum(["createdAt", "updatedAt"]).default("createdAt"),

    sortOrder: z.enum(["asc", "desc"]).default("desc"),

    limit: z.number().int().min(1).max(50).default(10),
  })
  .refine(
    (data) => !data.fromDate || !data.toDate || data.fromDate <= data.toDate,
    {
      message: "fromDate cannot be later than toDate",
      path: ["fromDate"],
    },
  );

const searchHistoryArgsSchema = z
  .object({
    user: z.string(),

    query: z.string().trim().min(1).optional(),

    operation: z.array(z.enum(operationValues)).optional(),

    fromDate: z.iso.date().optional(),

    toDate: z.iso.date().optional(),

    sortBy: z.enum(["createdAt", "updatedAt"]).default("createdAt"),

    sortOrder: z.enum(["asc", "desc"]).default("desc"),

    limit: z.number().int().min(1).max(50).default(10),
  })
  .refine(
    (data) => !data.fromDate || !data.toDate || data.fromDate <= data.toDate,
    {
      message: "fromDate cannot be later than toDate",
      path: ["fromDate"],
    },
  );
export { searchDocumentsArgsSchema, searchHistoryArgsSchema };
