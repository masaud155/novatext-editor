import { useEffect, useRef } from "react";
import type { Editor } from "@tiptap/react";
import type { JSONContent } from "@tiptap/react";

export function useControlledEditorState(editor: Editor | null, value?: string | JSONContent) {
  const lastValue = useRef(value);

  useEffect(() => {
    if (!editor || value === undefined || value === lastValue.current) return;
    const current = typeof value === "string" ? editor.getHTML() : JSON.stringify(editor.getJSON());
    const next = typeof value === "string" ? value : JSON.stringify(value);
    if (current !== next) editor.commands.setContent(value, false);
    lastValue.current = value;
  }, [editor, value]);

  return {
    markCommitted: (value: string | JSONContent) => {
      lastValue.current = value;
    }
  };
}
