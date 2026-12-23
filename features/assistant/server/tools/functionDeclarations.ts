import { operationValues } from "@/types/operation";

const searchDocumentsDeclaration = {
  type: "function",
  name: "searchDocuments",
  description:
    "Search the user's saved documents using optional keyword, operation type, and date filters. Supports sorting and limiting the number of returned documents. Returns matching saved documents.",
  parameters: {
    type: "object",
    properties: {
      query: {
        type: "string",
        description:
          "Keywords or search phrases to search for in document fields (title and generated response).",
      },
      operation: {
        type: "array",
        items: {
          type: "string",
          enum: operationValues,
        },
        description: "One or more operation types to filter documents by.",
      },
      fromDate: {
        type: "string",
        description:
          "Include documents created on or after this date. Format - YYYY-MM-DD",
      },
      toDate: {
        type: "string",
        description:
          "Include documents created on or before this date. Format - YYYY-MM-DD",
      },
      sortBy: {
        type: "string",
        enum: ["createdAt", "updatedAt"],
        description: "Field used to sort matching documents.",
      },
      sortOrder: {
        type: "string",
        enum: ["asc", "desc"],
        description: "asc for ascending or desc for descending order.",
      },
      limit: {
        type: "number",
        description:
          "Maximum number of matching documents to return. Must be between 1 and 50.",
      },
    },
  },
} as const;

const searchHistoryDeclaration = {
  type: "function",
  name: "searchHistory",
  description:
    "Search the user's history using optional keywords, operation type, and date filters. Supports sorting and limiting the number of returned history. Returns matching saved history.",
  parameters: {
    type: "object",
    properties: {
      query: {
        type: "string",
        description:
          "Keywords or search phrases to search for in history fields (title, original response and generated response).",
      },
      operation: {
        type: "array",
        items: {
          type: "string",
          enum: operationValues,
        },
        description: "One or more operation types to filter history by.",
      },
      fromDate: {
        type: "string",
        description:
          "Include history created on or after this date. Format - YYYY-MM-DD",
      },
      toDate: {
        type: "string",
        description:
          "Include history created on or before this date. Format - YYYY-MM-DD",
      },
      sortBy: {
        type: "string",
        enum: ["createdAt", "updatedAt"],
        description: "Field used to sort matching history.",
      },
      sortOrder: {
        type: "string",
        enum: ["asc", "desc"],
        description: "asc for ascending or desc for descending order.",
      },
      limit: {
        type: "number",
        description:
          "Maximum number of matching history to return. Must be between 1 and 50.",
      },
    },
  },
} as const;

const getDocumentDetailsDeclaration = {
  type: "function",
  name: "getDocumentDetails",
  description:
    "Retrieve the complete details and content of a specific saved Document using its exact document ID. Use this when the user wants to open, view, or read a particular saved Document.",
  parameters: {
    type: "object",
    properties: {
      id: {
        type: "string",
        description:
          "The exact ID of the saved Document obtained from previous search results or conversation context.",
      },
    },
    required: ["id"],
  },
} as const;

const getHistoryDetailsDeclaration = {
  type: "function",
  name: "getHistoryDetails",
  description:
    "Retrieve the complete original input and generated response for one specific History record. Use this when the user asks to view or read a particular past AI operation.",
  parameters: {
    type: "object",
    properties: {
      id: {
        type: "string",
        description:
          "The exact History ID obtained from previous search results or conversation context.",
      },
    },
    required: ["id"],
  },
} as const;

export {
  searchDocumentsDeclaration,
  searchHistoryDeclaration,
  getDocumentDetailsDeclaration,
  getHistoryDetailsDeclaration,
};
