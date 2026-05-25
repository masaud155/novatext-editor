import { useEffect } from "react";
import type { Editor } from "@tiptap/react";
import type { NovaTextEditorProps } from "../types/editor.types";
import { serializeEditor } from "../utils/contentUtils";

export function useEditorShortcuts(editor: Editor | null, onSave?: NovaTextEditorProps["onSave"]) {
  useEffect(() => {
    if (!editor || typeof window === "undefined") return;
    const handle = (event: KeyboardEvent) => {
      const mod = event.metaKey || event.ctrlKey;
      if (!mod) return;
      if (event.key.toLowerCase() === "s") {
        event.preventDefault();
        onSave?.({ editor, ...serializeEditor(editor) });
      }
      if (event.altKey && ["1", "2", "3"].includes(event.key)) {
        event.preventDefault();
        editor.chain().focus().toggleHeading({ level: Number(event.key) as 1 | 2 | 3 }).run();
      }
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [editor, onSave]);
}
