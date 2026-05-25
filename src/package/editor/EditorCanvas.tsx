import type { Editor } from "@tiptap/react";
import { clsx } from "clsx";
import { EditorViewport } from "./EditorViewport";
import type { NovaCanvasMode } from "../types/editor.types";

interface EditorCanvasProps {
  editor: Editor | null;
  mode?: NovaCanvasMode;
  title?: string;
  className?: string;
}

export function EditorCanvas({ editor, mode = "document", title = "Untitled draft", className }: EditorCanvasProps) {
  return (
    <div className={clsx("nt-canvas", `nt-canvas-${mode}`, className)}>
      {mode === "cms" ? (
        <div className="nt-cms-meta" aria-label="CMS metadata preview">
          <input placeholder="Post title" defaultValue={title} />
          <div>
            <input placeholder="SEO title" />
            <input placeholder="Tags" />
          </div>
        </div>
      ) : null}
      {mode === "medium" ? <div className="nt-medium-title">{title}</div> : null}
      <EditorViewport editor={editor} />
    </div>
  );
}
