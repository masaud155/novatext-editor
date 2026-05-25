import type { Editor, JSONContent } from "@tiptap/react";
import { htmlToMarkdown } from "./markdownUtils";

export function serializeEditor(editor: Editor) {
  return {
    html: editor.getHTML(),
    json: editor.getJSON(),
    text: editor.getText(),
    markdown: htmlToMarkdown(editor.getHTML())
  };
}

export function outputForFormat(editor: Editor, format: "html" | "json" | "markdown" | "text") {
  const content = serializeEditor(editor);
  if (format === "json") return content.json as JSONContent;
  return content[format];
}
