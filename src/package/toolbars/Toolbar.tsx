import type { Editor } from "@tiptap/react";
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Bold,
  Code,
  Eraser,
  Heading1,
  Heading2,
  Heading3,
  Highlighter,
  Italic,
  List,
  ListChecks,
  ListOrdered,
  Minus,
  Pilcrow,
  Quote,
  Redo2,
  Save,
  Strikethrough,
  Subscript,
  Superscript,
  Table,
  Underline,
  Undo2
} from "lucide-react";
import { ColorPicker } from "../controls/ColorPicker";
import { ExportMenu } from "../controls/ExportMenu";
import { ImageDialog } from "../controls/ImageDialog";
import { LinkDialog } from "../controls/LinkDialog";
import { TableControls } from "../controls/TableControls";
import { ToolbarButton } from "./ToolbarButton";
import { ToolbarGroup } from "./ToolbarGroup";
import type { NovaTextEditorProps } from "../types/editor.types";
import type { NovaToolbarItem, ToolbarMode } from "../types/toolbar.types";

interface ToolbarProps {
  editor: Editor | null;
  mode: ToolbarMode | false;
  density?: NovaTextEditorProps["toolbarDensity"];
  customItems?: NovaToolbarItem[];
  onSave?: NovaTextEditorProps["onSave"];
  onImageUpload?: NovaTextEditorProps["onImageUpload"];
}

export function Toolbar({ editor, mode, density = "comfortable", customItems = [], onSave, onImageUpload }: ToolbarProps) {
  if (!editor || mode === false || mode === "none") return null;
  const minimal = mode === "minimal";
  const ribbon = mode === "ribbon";

  const run = (command: () => void) => command();
  const save = () => onSave?.({ editor, html: editor.getHTML(), json: editor.getJSON(), text: editor.getText(), markdown: "" });

  return (
    <div className={`nt-toolbar nt-toolbar-${mode} nt-toolbar-density-${density}`} aria-label="Editor toolbar">
      <ToolbarGroup>
        <ToolbarButton icon={<Undo2 size={16} />} label="Undo" onClick={() => run(() => editor.chain().focus().undo().run())} />
        <ToolbarButton icon={<Redo2 size={16} />} label="Redo" onClick={() => run(() => editor.chain().focus().redo().run())} />
        {onSave ? <ToolbarButton icon={<Save size={16} />} label="Save" onClick={save} /> : null}
      </ToolbarGroup>

      <ToolbarGroup>
        <ToolbarButton icon={<Pilcrow size={16} />} label="Paragraph" active={editor.isActive("paragraph")} onClick={() => editor.chain().focus().setParagraph().run()} />
        <ToolbarButton icon={<Heading1 size={16} />} label="Heading 1" active={editor.isActive("heading", { level: 1 })} onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} />
        {!minimal ? <ToolbarButton icon={<Heading2 size={16} />} label="Heading 2" active={editor.isActive("heading", { level: 2 })} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} /> : null}
        {!minimal ? <ToolbarButton icon={<Heading3 size={16} />} label="Heading 3" active={editor.isActive("heading", { level: 3 })} onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} /> : null}
      </ToolbarGroup>

      <ToolbarGroup>
        <ToolbarButton icon={<Bold size={16} />} label="Bold" active={editor.isActive("bold")} onClick={() => editor.chain().focus().toggleBold().run()} />
        <ToolbarButton icon={<Italic size={16} />} label="Italic" active={editor.isActive("italic")} onClick={() => editor.chain().focus().toggleItalic().run()} />
        <ToolbarButton icon={<Underline size={16} />} label="Underline" active={editor.isActive("underline")} onClick={() => editor.chain().focus().toggleUnderline().run()} />
        {!minimal ? <ToolbarButton icon={<Strikethrough size={16} />} label="Strike" active={editor.isActive("strike")} onClick={() => editor.chain().focus().toggleStrike().run()} /> : null}
        {!minimal ? <ToolbarButton icon={<Code size={16} />} label="Inline code" active={editor.isActive("code")} onClick={() => editor.chain().focus().toggleCode().run()} /> : null}
        {!minimal ? <ToolbarButton icon={<Superscript size={16} />} label="Superscript" active={editor.isActive("superscript")} onClick={() => editor.chain().focus().toggleSuperscript().run()} /> : null}
        {!minimal ? <ToolbarButton icon={<Subscript size={16} />} label="Subscript" active={editor.isActive("subscript")} onClick={() => editor.chain().focus().toggleSubscript().run()} /> : null}
      </ToolbarGroup>

      {!minimal ? (
        <ToolbarGroup>
          <ColorPicker label="Text color" onChange={(color) => (color ? editor.chain().focus().setColor(color).run() : editor.chain().focus().unsetColor().run())} />
          <ColorPicker label="Highlight color" onChange={(color) => (color ? editor.chain().focus().toggleHighlight({ color }).run() : editor.chain().focus().unsetHighlight().run())} />
          <ToolbarButton icon={<Highlighter size={16} />} label="Clear formatting" onClick={() => editor.chain().focus().unsetAllMarks().clearNodes().run()} />
        </ToolbarGroup>
      ) : null}

      <ToolbarGroup>
        <ToolbarButton icon={<List size={16} />} label="Bullet list" active={editor.isActive("bulletList")} onClick={() => editor.chain().focus().toggleBulletList().run()} />
        <ToolbarButton icon={<ListOrdered size={16} />} label="Numbered list" active={editor.isActive("orderedList")} onClick={() => editor.chain().focus().toggleOrderedList().run()} />
        {!minimal ? <ToolbarButton icon={<ListChecks size={16} />} label="Task list" active={editor.isActive("taskList")} onClick={() => editor.chain().focus().toggleTaskList().run()} /> : null}
        {!minimal ? <ToolbarButton icon={<Quote size={16} />} label="Quote" active={editor.isActive("blockquote")} onClick={() => editor.chain().focus().toggleBlockquote().run()} /> : null}
        {!minimal ? <ToolbarButton icon={<Minus size={16} />} label="Divider" onClick={() => editor.chain().focus().setHorizontalRule().run()} /> : null}
      </ToolbarGroup>

      {!minimal ? (
        <ToolbarGroup>
          <ToolbarButton icon={<AlignLeft size={16} />} label="Align left" onClick={() => editor.chain().focus().setTextAlign("left").run()} />
          <ToolbarButton icon={<AlignCenter size={16} />} label="Align center" onClick={() => editor.chain().focus().setTextAlign("center").run()} />
          <ToolbarButton icon={<AlignRight size={16} />} label="Align right" onClick={() => editor.chain().focus().setTextAlign("right").run()} />
          <ToolbarButton icon={<AlignJustify size={16} />} label="Justify" onClick={() => editor.chain().focus().setTextAlign("justify").run()} />
          <ToolbarButton icon={<Eraser size={16} />} label="Unset alignment" onClick={() => editor.chain().focus().unsetTextAlign().run()} />
        </ToolbarGroup>
      ) : null}

      {ribbon ? (
        <div className="nt-toolbar-ribbon-row">
          <LinkDialog editor={editor} />
          <ImageDialog editor={editor} onImageUpload={onImageUpload} />
          <TableControls editor={editor} />
          <ExportMenu editor={editor} />
          <button type="button" onClick={() => editor.chain().focus().setCallout("info").run()}>
            <Table size={14} /> Callout
          </button>
        </div>
      ) : null}
      {customItems.length ? (
        <ToolbarGroup>
          {customItems.map((item) => (
            <ToolbarButton key={item.id} icon={item.icon} label={item.label} active={item.isActive?.(editor)} disabled={item.isDisabled?.(editor)} onClick={() => item.run(editor)} />
          ))}
        </ToolbarGroup>
      ) : null}
    </div>
  );
}
