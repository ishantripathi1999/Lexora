import { searchArgsSchema } from "@/features/assistant/server/schemas";
import type { SearchArgs, ToolResult } from "@/features/assistant/server/types";
import type { AssistantListItem } from "@/features/assistant/types";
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

const availableTools = {
  searchDocuments: {
    func: searchDocuments,
    argsSchema: searchArgsSchema,
  },
  searchHistory: { func: searchHistory, argsSchema: searchArgsSchema },
};

type ToolName = keyof typeof availableTools;

function isValidToolName(name: string): name is ToolName {
  return name in availableTools;
}

export { availableTools, isValidToolName };
