import type { Editor } from "@tiptap/react";
import { Download, Printer } from "lucide-react";
import { copyEditorOutput, downloadEditorOutput } from "../utils/exportUtils";

export function ExportMenu({ editor }: { editor: Editor | null }) {
  if (!editor) return null;
  return (
    <div className="nt-export-menu" aria-label="Export tools">
      <button type="button" onClick={() => copyEditorOutput(editor, "html")}>Copy HTML</button>
      <button type="button" onClick={() => copyEditorOutput(editor, "markdown")}>Copy MD</button>
      <button type="button" onClick={() => copyEditorOutput(editor, "text")}>Copy Text</button>
      <button type="button" aria-label="Download markdown" onClick={() => downloadEditorOutput(editor, "markdown")}>
        <Download size={14} /> .md
      </button>
      <button type="button" aria-label="Print" onClick={() => typeof window !== "undefined" && window.print()}>
        <Printer size={14} /> Print
      </button>
    </div>
  );
}
