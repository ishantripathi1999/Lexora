import {
  searchDocumentsArgsSchema,
  searchHistoryArgsSchema,
} from "@/features/assistant/server/schemas/toolArguments";
import type {
  SearchDocumentsArgs,
  SearchHistoryArgs,
} from "@/features/assistant/types";
import { QueryFilter } from "mongoose";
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
}: SearchDocumentsArgs) {
  try {
    const filter: QueryFilter<Document> = { user };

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
    if (fromDate && toDate) {
      filter["createdAt"] = { ["$gte"]: fromDate, ["$lte"]: toDate };
    }

    const data = await Document.find(filter)
      .sort({ [sortBy]: sortOrder })
      .limit(limit)
      .lean();

    return { success: true, length: data.length, data };
  } catch (error) {
    console.log(error);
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
}: SearchHistoryArgs) {
  try {
    const filter: QueryFilter<Document> = { user };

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

    if (fromDate && toDate) {
      filter["createdAt"] = { ["$gte"]: fromDate, ["$lte"]: toDate };
    }

    console.log("filter", filter);

    const data = await History.find(filter)
      .sort({ [sortBy]: sortOrder })
      .limit(limit)
      .lean();

    return { success: true, length: data.length, data };
  } catch (error) {
    console.log(error);

    return {
      success: false,
      message: "Error occurred while finding history",
    };
  }
}

const availableTools = {
  searchDocuments: {
    func: searchDocuments,
    argsSchema: searchDocumentsArgsSchema,
  },
  searchHistory: { func: searchHistory, argsSchema: searchHistoryArgsSchema },
};

type ToolName = keyof typeof availableTools;

function isValidToolName(name: string): name is ToolName {
  return name in availableTools;
}

export { availableTools, isValidToolName };
