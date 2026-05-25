import { useEffect, useMemo, useState } from "react";
import type { Editor } from "@tiptap/react";
import { Code, Heading1, Heading2, ImagePlus, List, ListChecks, ListOrdered, Minus, Quote, Table2, Text, TriangleAlert } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { SlashCommandItem } from "../types/editor.types";

export function defaultSlashCommands(editor: Editor): SlashCommandItem[] {
  return [
    { id: "text", title: "Text", description: "Plain paragraph", icon: <Text size={16} />, run: () => editor.chain().focus().setParagraph().run() },
    { id: "h1", title: "Heading 1", description: "Large section heading", icon: <Heading1 size={16} />, run: () => editor.chain().focus().toggleHeading({ level: 1 }).run() },
    { id: "h2", title: "Heading 2", description: "Medium section heading", icon: <Heading2 size={16} />, run: () => editor.chain().focus().toggleHeading({ level: 2 }).run() },
    { id: "bullet", title: "Bullet list", description: "Unordered list", icon: <List size={16} />, run: () => editor.chain().focus().toggleBulletList().run() },
    { id: "ordered", title: "Numbered list", description: "Ordered list", icon: <ListOrdered size={16} />, run: () => editor.chain().focus().toggleOrderedList().run() },
    { id: "tasks", title: "Task list", description: "Checklist with nested tasks", icon: <ListChecks size={16} />, run: () => editor.chain().focus().toggleTaskList().run() },
    { id: "quote", title: "Quote", description: "Blockquote", icon: <Quote size={16} />, run: () => editor.chain().focus().toggleBlockquote().run() },
    { id: "code", title: "Code block", description: "Preformatted code", icon: <Code size={16} />, run: () => editor.chain().focus().toggleCodeBlock().run() },
    { id: "divider", title: "Divider", description: "Horizontal rule", icon: <Minus size={16} />, run: () => editor.chain().focus().setHorizontalRule().run() },
    { id: "image", title: "Image", description: "Insert sample image", icon: <ImagePlus size={16} />, run: () => editor.chain().focus().setImage({ src: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80" }).run() },
    { id: "table", title: "Table", description: "3 by 3 table", icon: <Table2 size={16} />, run: () => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run() },
    { id: "callout", title: "Warning", description: "Callout block", icon: <TriangleAlert size={16} />, run: () => editor.chain().focus().setCallout("warning").run() }
  ];
}

export function SlashCommandMenu({ editor, customCommands = [] }: { editor: Editor | null; customCommands?: SlashCommandItem[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const commands = useMemo(() => (editor ? [...defaultSlashCommands(editor), ...customCommands] : []), [editor, customCommands]);
  const filtered = commands.filter((item) => `${item.title} ${item.description} ${item.keywords?.join(" ") ?? ""}`.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    if (!editor) return;
    const update = () => {
      const before = editor.state.doc.textBetween(Math.max(0, editor.state.selection.from - 24), editor.state.selection.from, "\n");
      const match = before.match(/\/([\w\s-]*)$/);
      setOpen(Boolean(match));
      setQuery(match?.[1] ?? "");
      setSelected(0);
    };
    editor.on("selectionUpdate", update);
    editor.on("update", update);
    return () => {
      editor.off("selectionUpdate", update);
      editor.off("update", update);
    };
  }, [editor]);

  useEffect(() => {
    if (!open || !editor) return;
    const handle = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setSelected((index) => Math.min(index + 1, filtered.length - 1));
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        setSelected((index) => Math.max(index - 1, 0));
      }
      if (event.key === "Enter" && filtered[selected]) {
        event.preventDefault();
        editor.chain().focus().deleteRange({ from: editor.state.selection.from - query.length - 1, to: editor.state.selection.from }).run();
        filtered[selected].run(editor);
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [editor, filtered, open, query.length, selected]);

  if (!editor) return null;
  return (
    <AnimatePresence>
      {open ? (
        <motion.div className="nt-slash-menu" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}>
          <div className="nt-slash-header">Blocks</div>
          {filtered.slice(0, 8).map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={index === selected ? "is-selected" : ""}
              onMouseDown={(event) => {
                event.preventDefault();
                editor.chain().focus().deleteRange({ from: editor.state.selection.from - query.length - 1, to: editor.state.selection.from }).run();
                item.run(editor);
                setOpen(false);
              }}
            >
              <span>{item.icon}</span>
              <strong>{item.title}</strong>
              <small>{item.description}</small>
            </button>
          ))}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
