import type { Editor } from "@tiptap/react";

export function TableControls({ editor }: { editor: Editor | null }) {
  if (!editor) return null;
  return (
    <div className="nt-table-controls" aria-label="Table controls">
      <button type="button" onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}>Table</button>
      <button type="button" onClick={() => editor.chain().focus().addRowAfter().run()}>Row</button>
      <button type="button" onClick={() => editor.chain().focus().addColumnAfter().run()}>Column</button>
      <button type="button" onClick={() => editor.chain().focus().toggleHeaderRow().run()}>Header</button>
      <button type="button" onClick={() => editor.chain().focus().deleteTable().run()}>Delete</button>
    </div>
  );
}
