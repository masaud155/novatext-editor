import type { Editor, Extension, JSONContent } from "@tiptap/react";
import type { NovaTextPlugin } from "./plugin.types";
import type { NovaToolbarItem, ToolbarMode } from "./toolbar.types";
import type { ThemeName, ThemeTokens } from "../themes/themeTokens";

export type NovaOutputFormat = "html" | "json" | "markdown" | "text";
export type NovaCanvasMode = "clean" | "document" | "medium" | "notion" | "cms" | "compact";
export type NovaToolbarDensity = "comfortable" | "compact" | "minimal";

export interface NovaTextEditorHandle {
  editor: Editor | null;
  getHTML: () => string;
  getJSON: () => JSONContent | null;
  getMarkdown: () => string;
  getText: () => string;
  setContent: (content: string | JSONContent) => void;
  clearContent: () => void;
  focus: () => void;
  blur: () => void;
  insertContent: (content: string | JSONContent) => void;
  insertTemplate: (template: { content: string }) => void;
  exportContent: (format?: NovaOutputFormat) => string | JSONContent | null;
}

export interface SlashCommandItem {
  id: string;
  title: string;
  description: string;
  icon?: React.ReactNode;
  keywords?: string[];
  category?: string;
  run: (editor: Editor) => void;
}

export interface NovaEditorStats {
  words: number;
  characters: number;
  paragraphs: number;
  readingTime: number;
  blockType: string;
}

export interface NovaTextEditorProps {
  value?: string | JSONContent;
  defaultValue?: string | JSONContent;
  onChange?: (content: string, editor: Editor) => void;
  onUpdate?: (payload: { editor: Editor; html: string; json: JSONContent; text: string; markdown: string }) => void;
  onSave?: (payload: { editor: Editor; html: string; json: JSONContent; text: string; markdown: string }) => void;
  placeholder?: string;
  readOnly?: boolean;
  disabled?: boolean;
  autoFocus?: boolean;
  minHeight?: number | string;
  maxHeight?: number | string;
  height?: number | string;
  className?: string;
  editorClassName?: string;
  contentClassName?: string;
  theme?: ThemeName;
  accentColor?: string;
  themeTokens?: Partial<ThemeTokens>;
  toolbar?: ToolbarMode | false;
  toolbarMode?: ToolbarMode | false;
  toolbarDensity?: NovaToolbarDensity;
  canvasMode?: NovaCanvasMode;
  bubbleToolbar?: boolean;
  floatingToolbar?: boolean;
  slashCommands?: boolean;
  commandPalette?: boolean;
  statusBar?: boolean;
  outputFormat?: NovaOutputFormat;
  extensions?: Extension[];
  plugins?: NovaTextPlugin[];
  templates?: Array<{ id: string; title: string; content: string }>;
  customToolbarItems?: NovaToolbarItem[];
  customSlashCommands?: SlashCommandItem[];
  customBlocks?: SlashCommandItem[];
  uploadImage?: (file: File) => Promise<string>;
  onImageUpload?: (file: File) => Promise<string>;
  onExport?: (format: NovaOutputFormat, value: string | JSONContent) => void;
  onError?: (error: Error) => void;
  debounceMs?: number;
}
