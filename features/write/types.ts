import type { Dispatch, SetStateAction } from "react";
import type { Operation } from "@/types/operation";
import * as z from "zod";
import { inputSchema } from "@/features/write/server/schemas/generate.schema";

export type GenerateInput = z.infer<typeof inputSchema>;

export interface WriteResult {
  resultText: string;
  resultTitle: string;
  operation: Operation;
}

export interface Option {
  key: string;
  label: string;
  inputType: "select" | "button";
  value: string;
  options?: string[];
}

export type OperationOptionsMap = Record<Operation, Option[]>;

export interface DraftEditorProps {
  draftText: string;
  setDraftText: Dispatch<SetStateAction<string>>;
  setResult: Dispatch<SetStateAction<WriteResult>>;
  setIsResultGenerating: Dispatch<SetStateAction<boolean>>;
  setIsDocumentSaved: Dispatch<SetStateAction<boolean>>;
  isResultGenerating: boolean;
  isDocumentSubmitting: boolean;
  defaultOperation: string;
}

export interface LexoraResultProps {
  result: WriteResult;
  isResultGenerating: boolean;
  isDocumentSubmitting: boolean;
  isDocumentSaved: boolean;
  setDraftText: Dispatch<SetStateAction<string>>;
  setIsDocumentSubmitting: Dispatch<SetStateAction<boolean>>;
  setIsDocumentSaved: Dispatch<SetStateAction<boolean>>;
}

export interface SelectDropdownProps {
  label: string;
  options: string[];
  optionValue: string;
  optionKey: string;
  handleSelectedOptionsChange: (key: string, value: string) => void;
}
