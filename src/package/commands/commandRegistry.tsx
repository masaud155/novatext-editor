import type { Editor } from "@tiptap/react";
import {
  Bold,
  Code,
  Download,
  FileText,
  Heading1,
  Heading2,
  ImagePlus,
  Italic,
  Link2,
  List,
  Minus,
  Quote,
  Save,
  Search,
  Table2,
  Trash2
} from "lucide-react";
import type { SlashCommandItem } from "../types/editor.types";
import { copyEditorOutput, downloadEditorOutput } from "../utils/exportUtils";

export interface NovaCommand {
  id: string;
  category: "Editor" | "Formatting" | "Insert" | "View" | "Export" | "Docs";
  title: string;
  description: string;
  icon?: React.ReactNode;
  keywords?: string[];
  run: (editor: Editor | null) => void;
}

export function getCommandRegistry(actions?: { openTemplates?: () => void; openDocs?: () => void; toggleTheme?: () => void; save?: () => void }): NovaCommand[] {
  return [
    { id: "focus", category: "Editor", title: "Focus editor", description: "Move focus into the writing canvas", icon: <Search size={16} />, run: (editor) => editor?.commands.focus() },
    { id: "clear", category: "Editor", title: "Clear content", description: "Remove all editor content", icon: <Trash2 size={16} />, run: (editor) => editor?.commands.clearContent() },
    { id: "templates", category: "Editor", title: "Open templates", description: "Browse writing, business, and developer templates", icon: <FileText size={16} />, run: () => actions?.openTemplates?.() },
    { id: "save", category: "Editor", title: "Save document", description: "Call the save callback", icon: <Save size={16} />, run: () => actions?.save?.() },
    { id: "bold", category: "Formatting", title: "Bold", description: "Toggle bold text", icon: <Bold size={16} />, run: (editor) => editor?.chain().focus().toggleBold().run() },
    { id: "italic", category: "Formatting", title: "Italic", description: "Toggle italic text", icon: <Italic size={16} />, run: (editor) => editor?.chain().focus().toggleItalic().run() },
    { id: "h1", category: "Formatting", title: "Heading 1", description: "Convert block to heading 1", icon: <Heading1 size={16} />, run: (editor) => editor?.chain().focus().toggleHeading({ level: 1 }).run() },
    { id: "h2", category: "Formatting", title: "Heading 2", description: "Convert block to heading 2", icon: <Heading2 size={16} />, run: (editor) => editor?.chain().focus().toggleHeading({ level: 2 }).run() },
    { id: "list", category: "Formatting", title: "Bullet list", description: "Toggle unordered list", icon: <List size={16} />, run: (editor) => editor?.chain().focus().toggleBulletList().run() },
    { id: "quote", category: "Formatting", title: "Quote", description: "Toggle blockquote", icon: <Quote size={16} />, run: (editor) => editor?.chain().focus().toggleBlockquote().run() },
    { id: "code", category: "Formatting", title: "Code block", description: "Toggle code block", icon: <Code size={16} />, run: (editor) => editor?.chain().focus().toggleCodeBlock().run() },
    { id: "image", category: "Insert", title: "Image", description: "Insert an image placeholder", icon: <ImagePlus size={16} />, run: (editor) => editor?.chain().focus().setImage({ src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80" }).run() },
    { id: "table", category: "Insert", title: "Table", description: "Insert a 3 by 3 table", icon: <Table2 size={16} />, run: (editor) => editor?.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run() },
    { id: "callout", category: "Insert", title: "Callout", description: "Insert a useful callout block", icon: <Quote size={16} />, run: (editor) => editor?.chain().focus().setCallout("info").run() },
    { id: "divider", category: "Insert", title: "Divider", description: "Insert a horizontal divider", icon: <Minus size={16} />, run: (editor) => editor?.chain().focus().setHorizontalRule().run() },
    { id: "link", category: "Insert", title: "Link", description: "Add a link to selected text", icon: <Link2 size={16} />, run: (editor) => editor?.chain().focus().setLink({ href: "https://" }).run() },
    { id: "theme", category: "View", title: "Toggle dark mode", description: "Switch the demo theme", icon: <Search size={16} />, run: () => actions?.toggleTheme?.() },
    { id: "copy-html", category: "Export", title: "Copy HTML", description: "Copy rendered HTML", icon: <Download size={16} />, run: (editor) => editor && void copyEditorOutput(editor, "html") },
    { id: "copy-markdown", category: "Export", title: "Copy Markdown", description: "Copy markdown output", icon: <Download size={16} />, run: (editor) => editor && void copyEditorOutput(editor, "markdown") },
    { id: "download-html", category: "Export", title: "Download HTML", description: "Download a .html file", icon: <Download size={16} />, run: (editor) => editor && downloadEditorOutput(editor, "html") },
    { id: "print", category: "Export", title: "Print document", description: "Open browser print dialog", icon: <Download size={16} />, run: () => typeof window !== "undefined" && window.print() },
    { id: "docs", category: "Docs", title: "Open API docs", description: "Read package usage examples", icon: <FileText size={16} />, run: () => actions?.openDocs?.() }
  ];
}

export function slashCommandsFromRegistry(editor: Editor, custom: SlashCommandItem[] = []) {
  const commands = getCommandRegistry()
    .filter((command) => ["Formatting", "Insert"].includes(command.category))
    .map<SlashCommandItem>((command) => ({
      id: command.id,
      title: command.title,
      description: command.description,
      icon: command.icon,
      keywords: command.keywords,
      category: command.category,
      run: () => command.run(editor)
    }));

  return [...commands, ...custom];
}
