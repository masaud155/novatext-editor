import { BubbleMenu, type Editor } from "@tiptap/react";
import { Bold, Code, Eraser, Italic, Link2, MessageSquare, Strikethrough, Underline } from "lucide-react";
import { ToolbarButton } from "./ToolbarButton";
import { ColorPicker } from "../controls/ColorPicker";

export function BubbleToolbar({ editor }: { editor: Editor | null }) {
  if (!editor) return null;
  return (
    <BubbleMenu editor={editor} tippyOptions={{ duration: 140 }}>
      <div className="nt-bubble-toolbar">
        <ToolbarButton icon={<Bold size={15} />} label="Bold" active={editor.isActive("bold")} onClick={() => editor.chain().focus().toggleBold().run()} />
        <ToolbarButton icon={<Italic size={15} />} label="Italic" active={editor.isActive("italic")} onClick={() => editor.chain().focus().toggleItalic().run()} />
        <ToolbarButton icon={<Underline size={15} />} label="Underline" active={editor.isActive("underline")} onClick={() => editor.chain().focus().toggleUnderline().run()} />
        <ToolbarButton icon={<Strikethrough size={15} />} label="Strike" active={editor.isActive("strike")} onClick={() => editor.chain().focus().toggleStrike().run()} />
        <ToolbarButton icon={<Link2 size={15} />} label="Link" onClick={() => editor.chain().focus().setLink({ href: "https://" }).run()} />
        <ColorPicker label="Text color" onChange={(color) => (color ? editor.chain().focus().setColor(color).run() : editor.chain().focus().unsetColor().run())} />
        <ToolbarButton icon={<Code size={15} />} label="Inline code" onClick={() => editor.chain().focus().toggleCode().run()} />
        <ToolbarButton icon={<MessageSquare size={15} />} label="Comment placeholder" disabled />
        <ToolbarButton icon={<Eraser size={15} />} label="Clear formatting" onClick={() => editor.chain().focus().unsetAllMarks().run()} />
      </div>
    </BubbleMenu>
  );
}
