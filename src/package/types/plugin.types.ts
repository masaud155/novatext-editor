import type { Editor, Extension } from "@tiptap/react";
import type { SlashCommandItem } from "./editor.types";
import type { NovaToolbarItem } from "./toolbar.types";

export interface NovaExportContext {
  editor: Editor;
  html: string;
  text: string;
  markdown: string;
}

export interface NovaKeyboardShortcut {
  key: string;
  label: string;
  run: (editor: Editor) => boolean | void;
}

export interface NovaTextPlugin {
  name: string;
  extensions?: Extension[];
  toolbarItems?: NovaToolbarItem[];
  slashCommands?: SlashCommandItem[];
  keyboardShortcuts?: NovaKeyboardShortcut[];
  exportHandlers?: Record<string, (context: NovaExportContext) => unknown>;
}
