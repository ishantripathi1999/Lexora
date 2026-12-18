"use server";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import dbConnect from "@/lib/mongodb";
import * as z from "zod";
import Document from "@/models/document.model";
import mongoose from "mongoose";
import type {
  CreateDocumentInput,
  UpdateDocumentInput,
  DeleteDocumentInput,
} from "@/features/documents/types";
import { operationValues } from "@/types/operation";
import { revalidatePath } from "next/cache";

const createDocumentSchema = z.object({
  title: z.string().nonempty("Cannot be empty"),
  response: z.string().nonempty("Cannot be empty"),
  operation: z.enum(operationValues),
});

const updateDocumentSchema = z.object({
  title: z.string(),
  response: z.string(),
  id: z.string().refine((val) => mongoose.isValidObjectId(val), {
    message: "Invalid MongoDB ObjectId",
  }),
});

const deleteDocumentSchema = z.object({
  id: z.string().refine((val) => mongoose.isValidObjectId(val), {
    message: "Invalid MongoDB ObjectId",
  }),
});

export async function createDocument(document: CreateDocumentInput) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return {
        success: false,
        message: "Unauthorized",
      };
    }
    const { title, response, operation } = createDocumentSchema.parse(document);
    const { id: user } = session.user;

    await dbConnect();

    await Document.create({ user, title, response, operation });
    return {
      success: true,
      message: "Document created",
    };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        message: "Document invalid",
      };
    }

    return {
      success: false,
      message: "Document creation failed",
    };
  }
}

export async function updateDocument(document: UpdateDocumentInput) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return {
        success: false,
        message: "Unauthorized",
      };
    }
    const {
      title,
      response,
      id: documentId,
    } = updateDocumentSchema.parse(document);
    const { id: user } = session.user;

    await dbConnect();

    const updatedDocument = await Document.findOneAndUpdate(
      { user, _id: documentId },
      { title, response },
      { new: true },
    );

    if (!updatedDocument) {
      return {
        success: false,
        message: "Document not found",
      };
    }
    return {
      success: true,
      message: "Document updated",
    };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        message: "Document invalid",
      };
    }

    return {
      success: false,
      message: "Document updation failed",
    };
  }
}

export async function deleteDocument(document: DeleteDocumentInput) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return {
        success: false,
        message: "Unauthorized",
      };
    }
    const { id: documentId } = deleteDocumentSchema.parse(document);
    const { id: user } = session.user;

    await dbConnect();

    const deletedDocument = await Document.findOneAndDelete({
      user,
      _id: documentId,
    });

    if (!deletedDocument) {
      return {
        success: false,
        message: "Document not found",
      };
    }
    revalidatePath("/documents");
    return {
      success: true,
      message: "Document deleted",
    };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        message: "Document invalid",
      };
    }

    return {
      success: false,
      message: "Document deletion failed",
    };
  }
}
