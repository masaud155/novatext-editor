import type { NovaCanvasMode, NovaOutputFormat, NovaToolbarDensity, ToolbarMode, ThemeName } from "../../package";
import { useLocalStorage } from "./useLocalStorage";

export interface DemoSettings {
  theme: ThemeName;
  accentColor: string;
  toolbarMode: ToolbarMode;
  toolbarDensity: NovaToolbarDensity;
  canvasMode: NovaCanvasMode;
  outputFormat: NovaOutputFormat;
  slashCommands: boolean;
  bubbleToolbar: boolean;
  floatingToolbar: boolean;
  statusBar: boolean;
  autosave: boolean;
  pageWidth: "narrow" | "standard" | "wide";
}

export function useDemoSettings() {
  return useLocalStorage<DemoSettings>("novatext-demo-settings", {
    theme: "docs",
    accentColor: "#0891b2",
    toolbarMode: "classic",
    toolbarDensity: "comfortable",
    canvasMode: "document",
    outputFormat: "html",
    slashCommands: true,
    bubbleToolbar: true,
    floatingToolbar: true,
    statusBar: true,
    autosave: true,
    pageWidth: "standard"
  });
}
