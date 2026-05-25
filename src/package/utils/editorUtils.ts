import type { Editor } from "@tiptap/react";

export function getCurrentBlockType(editor: Editor | null) {
  if (!editor) return "none";
  if (editor.isActive("heading", { level: 1 })) return "Heading 1";
  if (editor.isActive("heading", { level: 2 })) return "Heading 2";
  if (editor.isActive("heading", { level: 3 })) return "Heading 3";
  if (editor.isActive("bulletList")) return "Bullet list";
  if (editor.isActive("orderedList")) return "Numbered list";
  if (editor.isActive("taskList")) return "Task list";
  if (editor.isActive("blockquote")) return "Quote";
  if (editor.isActive("codeBlock")) return "Code block";
  if (editor.isActive("table")) return "Table";
  if (editor.isActive("callout")) return "Callout";
  return "Paragraph";
}
