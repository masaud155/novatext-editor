import type { Editor } from "@tiptap/react";

export type ToolbarMode = "classic" | "floating" | "ribbon" | "minimal" | "none";

export interface NovaToolbarItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  group?: string;
  isActive?: (editor: Editor) => boolean;
  isDisabled?: (editor: Editor) => boolean;
  run: (editor: Editor) => void;
}
