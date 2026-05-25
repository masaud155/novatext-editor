import type { Editor } from "@tiptap/react";
import { serializeEditor } from "./contentUtils";
import { downloadTextFile } from "./htmlUtils";

export function exportToHTML(editor: Editor) {
  return serializeEditor(editor).html;
}

export function exportToMarkdown(editor: Editor) {
  return serializeEditor(editor).markdown;
}

export function exportToText(editor: Editor) {
  return serializeEditor(editor).text;
}

export function exportToJSON(editor: Editor) {
  return serializeEditor(editor).json;
}

export async function copyEditorOutput(editor: Editor, format: "html" | "markdown" | "text") {
  if (typeof navigator === "undefined" || !navigator.clipboard) return false;
  const payload = format === "html" ? exportToHTML(editor) : format === "markdown" ? exportToMarkdown(editor) : exportToText(editor);
  await navigator.clipboard.writeText(payload);
  return true;
}

export function downloadEditorOutput(editor: Editor, format: "html" | "markdown" | "text" | "json") {
  const extension = format === "markdown" ? "md" : format;
  const content = format === "json" ? JSON.stringify(exportToJSON(editor), null, 2) : format === "html" ? exportToHTML(editor) : format === "markdown" ? exportToMarkdown(editor) : exportToText(editor);
  downloadTextFile(`novatext-export.${extension}`, content, format === "html" ? "text/html" : "text/plain");
}
