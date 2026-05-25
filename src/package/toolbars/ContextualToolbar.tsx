import type { Editor } from "@tiptap/react";

export function ContextualToolbar({ editor }: { editor: Editor | null }) {
  if (!editor || (!editor.isActive("image") && !editor.isActive("table") && !editor.isActive("callout"))) return null;
  return (
    <div className="nt-contextual-toolbar" aria-label="Contextual controls">
      {editor.isActive("image") ? (
        <>
          <button type="button" onClick={() => editor.chain().focus().updateAttributes("image", { width: "50%" }).run()}>50%</button>
          <button type="button" onClick={() => editor.chain().focus().updateAttributes("image", { align: "center" }).run()}>Center</button>
          <button type="button" onClick={() => editor.chain().focus().deleteSelection().run()}>Remove</button>
        </>
      ) : null}
      {editor.isActive("table") ? (
        <>
          <button type="button" onClick={() => editor.chain().focus().addRowAfter().run()}>Add row</button>
          <button type="button" onClick={() => editor.chain().focus().addColumnAfter().run()}>Add column</button>
          <button type="button" onClick={() => editor.chain().focus().deleteTable().run()}>Delete table</button>
        </>
      ) : null}
      {editor.isActive("callout") ? (
        <>
          <button type="button" onClick={() => editor.chain().focus().updateAttributes("callout", { kind: "info" }).run()}>Info</button>
          <button type="button" onClick={() => editor.chain().focus().updateAttributes("callout", { kind: "warning" }).run()}>Warning</button>
        </>
      ) : null}
    </div>
  );
}
