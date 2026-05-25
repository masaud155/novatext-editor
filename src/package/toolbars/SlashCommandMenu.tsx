import { useEffect, useMemo, useState } from "react";
import type { Editor } from "@tiptap/react";
import { CalendarDays, Code, File, Heading1, Heading2, ImagePlus, List, ListChecks, ListOrdered, Minus, Quote, Smile, Table2, Text, TriangleAlert, Video } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { SlashCommandItem } from "../types/editor.types";

export function defaultSlashCommands(editor: Editor): SlashCommandItem[] {
  return [
    { id: "text", category: "Basic", title: "Text", description: "Plain paragraph", icon: <Text size={16} />, run: () => editor.chain().focus().setParagraph().run() },
    { id: "h1", category: "Basic", title: "Heading 1", description: "Large section heading", icon: <Heading1 size={16} />, run: () => editor.chain().focus().toggleHeading({ level: 1 }).run() },
    { id: "h2", category: "Basic", title: "Heading 2", description: "Medium section heading", icon: <Heading2 size={16} />, run: () => editor.chain().focus().toggleHeading({ level: 2 }).run() },
    { id: "bullet", category: "Basic", title: "Bullet list", description: "Unordered list", icon: <List size={16} />, run: () => editor.chain().focus().toggleBulletList().run() },
    { id: "ordered", category: "Basic", title: "Numbered list", description: "Ordered list", icon: <ListOrdered size={16} />, run: () => editor.chain().focus().toggleOrderedList().run() },
    { id: "tasks", category: "Basic", title: "Task list", description: "Checklist with nested tasks", icon: <ListChecks size={16} />, run: () => editor.chain().focus().toggleTaskList().run() },
    { id: "quote", category: "Blocks", title: "Quote", description: "Blockquote", icon: <Quote size={16} />, run: () => editor.chain().focus().toggleBlockquote().run() },
    { id: "code", category: "Blocks", title: "Code block", description: "Preformatted code", icon: <Code size={16} />, run: () => editor.chain().focus().toggleCodeBlock().run() },
    { id: "divider", category: "Blocks", title: "Divider", description: "Horizontal rule", icon: <Minus size={16} />, run: () => editor.chain().focus().setHorizontalRule().run() },
    { id: "callout", category: "Blocks", title: "Warning", description: "Callout block", icon: <TriangleAlert size={16} />, run: () => editor.chain().focus().setCallout("warning").run() },
    { id: "image", category: "Media", title: "Image", description: "Insert sample image", icon: <ImagePlus size={16} />, run: () => editor.chain().focus().setImage({ src: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80" }).run() },
    { id: "video", category: "Media", title: "Video embed", description: "Placeholder embed block", icon: <Video size={16} />, run: () => editor.chain().focus().insertContent("<aside data-type='callout' data-kind='info'><p>Video embed placeholder</p></aside>").run() },
    { id: "file", category: "Media", title: "File attachment", description: "Attachment placeholder", icon: <File size={16} />, run: () => editor.chain().focus().insertContent("<aside data-type='callout' data-kind='info'><p>File attachment placeholder</p></aside>").run() },
    { id: "table", category: "Advanced", title: "Table", description: "3 by 3 table", icon: <Table2 size={16} />, run: () => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run() },
    { id: "date", category: "Advanced", title: "Date", description: "Insert today's date", icon: <CalendarDays size={16} />, run: () => editor.chain().focus().insertContent(new Date().toLocaleDateString()).run() },
    { id: "emoji", category: "Advanced", title: "Emoji", description: "Emoji placeholder", icon: <Smile size={16} />, run: () => editor.chain().focus().insertContent("✨").run() }
  ];
}

export function SlashCommandMenu({ editor, customCommands = [] }: { editor: Editor | null; customCommands?: SlashCommandItem[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const commands = useMemo(() => (editor ? [...defaultSlashCommands(editor), ...customCommands] : []), [editor, customCommands]);
  const filtered = commands.filter((item) => `${item.title} ${item.description} ${item.keywords?.join(" ") ?? ""}`.toLowerCase().includes(query.toLowerCase()));
  const grouped = filtered.slice(0, 12).reduce<Record<string, SlashCommandItem[]>>((acc, item) => {
    const category = item.category ?? "Recent";
    acc[category] = [...(acc[category] ?? []), item];
    return acc;
  }, {});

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
          {filtered.length === 0 ? <div className="nt-slash-empty">No matching blocks.</div> : null}
          {Object.entries(grouped).map(([category, items]) => (
            <div key={category}>
              <div className="nt-slash-category">{category}</div>
              {items.map((item) => {
                const index = filtered.findIndex((filteredItem) => filteredItem.id === item.id);
                return (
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
                );
              })}
            </div>
          ))}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
