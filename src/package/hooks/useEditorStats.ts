import type { Editor } from "@tiptap/react";
import { getCurrentBlockType } from "../utils/editorUtils";

export function useEditorStats(editor: Editor | null) {
  const text = editor?.getText() ?? "";
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const characters = text.length;
  const paragraphs = editor?.state.doc.content.childCount ?? 0;

  return {
    words,
    characters,
    paragraphs,
    readingTime: Math.max(1, Math.ceil(words / 220)),
    blockType: getCurrentBlockType(editor)
  };
}
