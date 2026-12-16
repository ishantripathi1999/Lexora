async function searchDocuments({
  query,
  operation,
  fromDate,
  toDate,
  sortBy,
  sortOrder,
  limit,
}: {
  query?: string;
  operation?: string[];
  fromDate?: string;
  toDate?: string;
  sortBy?: string;
  sortOrder?: string;
  limit?: number;
}) {
  console.log("searchDocuments called...");
}

async function searchHistory({
  query,
  operation,
  fromDate,
  toDate,
  sortBy,
  sortOrder,
  limit,
}: {
  query?: string;
  operation?: string;
  fromDate?: string;
  toDate?: string;
  sortBy?: string;
  sortOrder?: string;
  limit?: number;
}) {}

const availableTools = {
  searchDocuments,
  searchHistory,
};

type ToolName = keyof typeof availableTools;

function isValidToolName(name: string): name is ToolName {
  return name in availableTools;
}

export { availableTools, isValidToolName };
