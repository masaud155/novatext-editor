import { EditorContent } from "@tiptap/react";
import type { Editor } from "@tiptap/react";
import { clsx } from "clsx";

export function EditorViewport({ editor, className }: { editor: Editor | null; className?: string }) {
  return (
    <div className={clsx("nt-viewport", className)}>
      <EditorContent editor={editor} />
    </div>
  );
}
