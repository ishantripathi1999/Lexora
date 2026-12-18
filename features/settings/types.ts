import type { ReactNode } from "react";

export interface SettingsPanelProps {
  title: string;
  description: string;
  children: ReactNode;
}

export interface SettingsFieldRowProps {
  id: string;
  label: string;
  help: string;
  children: ReactNode;
}

export interface SettingsSelectProps {
  id: string;
  value: string;
  options: string[];
  onValueChange?: (value: string) => void;
}
