import { createContext, useContext } from "react";
import type { Editor } from "@tiptap/react";

const NovaEditorContext = createContext<Editor | null>(null);

export function EditorProvider({ editor, children }: { editor: Editor | null; children: React.ReactNode }) {
  return <NovaEditorContext.Provider value={editor}>{children}</NovaEditorContext.Provider>;
}

export function useNovaEditorContext() {
  return useContext(NovaEditorContext);
}
