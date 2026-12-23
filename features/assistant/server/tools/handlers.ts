import {
  documentArgsSchema,
  historyArgsSchema,
  searchArgsSchema,
} from "@/features/assistant/server/schemas";
import type { SearchArgs, ToolResult } from "@/features/assistant/server/types";
import type { AssistantListItem } from "@/features/assistant/types";
import type { AssistantDocumentDetails } from "@/features/assistant/types";
import type { AssistantHistoryDetails } from "@/features/assistant/types";
import type { DocumentRecord } from "@/features/documents/server/types";
import type { HistoryRecord } from "@/features/history/server/types";
import { formatDate } from "@/utils/formatDate";
import type { QueryFilter } from "mongoose";
import Document from "@/models/document.model";
import History from "@/models/history.model";

async function searchDocuments({
  user,
  query,
  operation,
  fromDate,
  toDate,
  sortBy,
  sortOrder,
  limit,
}: SearchArgs): Promise<ToolResult<AssistantListItem[]>> {
  try {
    const filter: QueryFilter<DocumentRecord> = { user };

    if (query) {
      const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter["$or"] = [
        { title: { $regex: escapedQuery, $options: "i" } },
        { response: { $regex: escapedQuery, $options: "i" } },
      ];
    }
    if (operation) {
      filter["operation"] = { ["$in"]: operation };
    }

    if (fromDate || toDate) {
      filter["createdAt"] = {};

      if (fromDate) {
        filter["createdAt"]["$gte"] = fromDate;
      }

      if (toDate) {
        filter["createdAt"]["$lte"] = toDate;
      }
    }

    const documents = await Document.find(filter)
      .sort({ [sortBy]: sortOrder })
      .limit(limit)
      .lean();
    const data: AssistantListItem[] = documents.map((document) => ({
      id: document._id.toString(),
      title: document.title,
      response: document.response,
      operation: document.operation,
      date: formatDate(document.createdAt),
    }));

    return { success: true, length: data.length, data };
  } catch (error) {
    return {
      success: false,
      message: "Error occurred while finding documents",
    };
  }
}

async function searchHistory({
  user,
  query,
  operation,
  fromDate,
  toDate,
  sortBy,
  sortOrder,
  limit,
}: SearchArgs): Promise<ToolResult<AssistantListItem[]>> {
  try {
    const filter: QueryFilter<HistoryRecord> = { user };

    if (query) {
      const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter["$or"] = [
        { title: { $regex: escapedQuery, $options: "i" } },
        { response: { $regex: escapedQuery, $options: "i" } },
        { original: { $regex: escapedQuery, $options: "i" } },
      ];
    }
    if (operation) {
      filter["operation"] = { ["$in"]: operation };
    }
    if (fromDate || toDate) {
      filter["createdAt"] = {};

      if (fromDate) {
        filter["createdAt"]["$gte"] = fromDate;
      }

      if (toDate) {
        filter["createdAt"]["$lte"] = toDate;
      }
    }

    const history = await History.find(filter)
      .sort({ [sortBy]: sortOrder })
      .limit(limit)
      .lean();
    const data: AssistantListItem[] = history.map((item) => ({
      id: item._id.toString(),
      title: item.title,
      response: item.response,
      operation: item.operation,
      date: formatDate(item.createdAt, "time"),
    }));

    return { success: true, length: data.length, data };
  } catch (error) {
    return {
      success: false,
      message: "Error occurred while finding history",
    };
  }
}

async function getDocumentDetails({ user, id }: { id: string; user: string }): Promise<ToolResult<AssistantDocumentDetails>> {
  try {
    const document = await Document.findOne({ _id: id, user });

    if (!document) {
      return {
        success: false,
        message: "Document not found",
      };
    }

    const data = {
      id: document._id.toString(),
      title: document.title,
      response: document.response,
      operation: document.operation,
      createdAt: document.createdAt.toISOString(),
      updatedAt: document.updatedAt.toISOString(),
    };

    return { success: true, length: 1, data };
  } catch (error) {
    return {
      success: false,
      message: "Error occurred while finding document",
    };
  }
}

async function getHistoryDetails({ user, id }: { id: string; user: string }): Promise<ToolResult<AssistantHistoryDetails>> {
  try {
    const history = await History.findOne({ _id: id, user });
    if (!history) {
      return { success: false, message: "History record not found" };
    }

    return {
      success: true,
      length: 1,
      data: {
        id: history._id.toString(),
        title: history.title,
        original: history.original,
        response: history.response,
        operation: history.operation,
        createdAt: history.createdAt.toISOString(),
      },
    };
  } catch {
    return { success: false, message: "Error occurred while finding history" };
  }
}

const availableTools = {
  searchDocuments: {
    func: searchDocuments,
    argsSchema: searchArgsSchema,
  },
  searchHistory: { func: searchHistory, argsSchema: searchArgsSchema },
  getDocumentDetails: {
    func: getDocumentDetails,
    argsSchema: documentArgsSchema,
  },
  getHistoryDetails: {
    func: getHistoryDetails,
    argsSchema: historyArgsSchema,
  },
};

type ToolName = keyof typeof availableTools;
type ToolRunResult =
  | { success: true; name: "searchDocuments" | "searchHistory"; data: AssistantListItem[] }
  | { success: true; name: "getDocumentDetails"; data: AssistantDocumentDetails }
  | { success: true; name: "getHistoryDetails"; data: AssistantHistoryDetails }
  | { success: false; message: string };

async function runTool(
  name: string,
  args: Record<string, unknown>,
  user: string,
): Promise<ToolRunResult> {
  if (!isValidToolName(name)) {
    return { success: false, message: "Requested function does not exist." };
  }

  const tool = availableTools[name];
  const validatedArgs = tool.argsSchema.safeParse({ ...args, user });
  if (!validatedArgs.success) {
    return { success: false, message: "Arguments of requested function are invalid." };
  }

  const result = await tool.func(validatedArgs.data as never);
  if (!result.success) return result;

  if (name === "getDocumentDetails") {
    return { success: true, name, data: result.data as AssistantDocumentDetails };
  }
  if (name === "getHistoryDetails") {
    return { success: true, name, data: result.data as AssistantHistoryDetails };
  }
  return { success: true, name, data: result.data as AssistantListItem[] };
}

function isValidToolName(name: string): name is ToolName {
  return name in availableTools;
}

export { availableTools, isValidToolName, runTool };
