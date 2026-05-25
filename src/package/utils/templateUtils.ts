import type { Editor } from "@tiptap/react";
import type { NovaTemplate } from "../templates/templateTypes";

export function insertTemplate(editor: Editor | null, template: NovaTemplate) {
  if (!editor) return false;
  return editor.chain().focus().setContent(template.content).run();
}

export function templateToPreview(template: NovaTemplate) {
  return template.content.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 180);
}
