import { FloatingMenu, type Editor } from "@tiptap/react";
import { ImagePlus, List, Pilcrow, Plus, Quote, Table2 } from "lucide-react";

export function FloatingToolbar({ editor }: { editor: Editor | null }) {
  if (!editor) return null;
  return (
    <FloatingMenu editor={editor} tippyOptions={{ duration: 140 }}>
      <div className="nt-floating-toolbar">
        <button type="button" aria-label="Insert menu"><Plus size={15} /></button>
        <button type="button" onClick={() => editor.chain().focus().setParagraph().run()}><Pilcrow size={14} /> Text</button>
        <button type="button" onClick={() => editor.chain().focus().toggleBulletList().run()}><List size={14} /> List</button>
        <button type="button" onClick={() => editor.chain().focus().toggleBlockquote().run()}><Quote size={14} /> Quote</button>
        <button type="button" onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}><Table2 size={14} /> Table</button>
        <button type="button" onClick={() => editor.chain().focus().setImage({ src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80" }).run()}><ImagePlus size={14} /> Image</button>
      </div>
    </FloatingMenu>
  );
}
