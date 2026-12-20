import mongoose from "mongoose";
import * as z from "zod";
import { operationValues } from "@/types/operation";

const createDocumentSchema = z.object({
  title: z.string().nonempty("Cannot be empty"),
  response: z.string().nonempty("Cannot be empty"),
  operation: z.enum(operationValues),
});

const updateDocumentSchema = z.object({
  title: z.string(),
  response: z.string(),
  id: z.string().refine((value) => mongoose.isValidObjectId(value), {
    message: "Invalid MongoDB ObjectId",
  }),
});

const deleteDocumentSchema = z.object({
  id: z.string().refine((value) => mongoose.isValidObjectId(value), {
    message: "Invalid MongoDB ObjectId",
  }),
});

export { createDocumentSchema, updateDocumentSchema, deleteDocumentSchema };
