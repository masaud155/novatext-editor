import type { Editor } from "@tiptap/react";

export function useEditorCommands(editor: Editor | null) {
  return {
    setLink: (href: string) => editor?.chain().focus().extendMarkRange("link").setLink({ href }).run(),
    unsetLink: () => editor?.chain().focus().extendMarkRange("link").unsetLink().run(),
    insertImage: (src: string, alt?: string) => editor?.chain().focus().setImage({ src, alt }).run(),
    insertTable: () => editor?.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run(),
    clearFormatting: () => editor?.chain().focus().unsetAllMarks().clearNodes().run()
  };
}
