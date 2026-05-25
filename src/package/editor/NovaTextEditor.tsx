import { forwardRef, useImperativeHandle, useMemo } from "react";
import { clsx } from "clsx";
import type { JSONContent } from "@tiptap/react";
import { EditorProvider } from "./EditorProvider";
import { EditorShell } from "./EditorShell";
import { EditorCanvas } from "./EditorCanvas";
import { Toolbar } from "../toolbars/Toolbar";
import { BubbleToolbar } from "../toolbars/BubbleToolbar";
import { FloatingToolbar } from "../toolbars/FloatingToolbar";
import { SlashCommandMenu } from "../toolbars/SlashCommandMenu";
import { ContextualToolbar } from "../toolbars/ContextualToolbar";
import { CommandPalette } from "../commands/CommandPalette";
import { ShortcutsDialog } from "../controls/ShortcutsDialog";
import { useNovaEditor } from "../hooks/useNovaEditor";
import { useEditorStats } from "../hooks/useEditorStats";
import { useEditorShortcuts } from "../hooks/useEditorShortcuts";
import { useControlledEditorState } from "../hooks/useControlledEditorState";
import { resolveThemeTokens, themeStyle } from "../themes/defaultTheme";
import type { NovaTextEditorHandle, NovaTextEditorProps } from "../types/editor.types";
import { htmlToMarkdown } from "../utils/markdownUtils";
import { outputForFormat, serializeEditor } from "../utils/contentUtils";

function toCssSize(value?: number | string) {
  return typeof value === "number" ? `${value}px` : value;
}

export const NovaTextEditor = forwardRef<NovaTextEditorHandle, NovaTextEditorProps>(function NovaTextEditor(props, ref) {
  const editor = useNovaEditor(props);
  const { markCommitted } = useControlledEditorState(editor, props.value);
  const stats = useEditorStats(editor);
  useEditorShortcuts(editor, props.onSave);

  const tokens = useMemo(() => resolveThemeTokens(props.theme, props.themeTokens, props.accentColor), [props.accentColor, props.theme, props.themeTokens]);
  const style = {
    ...themeStyle(tokens),
    minHeight: toCssSize(props.minHeight),
    maxHeight: toCssSize(props.maxHeight),
    height: toCssSize(props.height)
  };

  useImperativeHandle(
    ref,
    () => ({
      editor,
      getHTML: () => editor?.getHTML() ?? "",
      getJSON: () => editor?.getJSON() ?? null,
      getMarkdown: () => htmlToMarkdown(editor?.getHTML() ?? ""),
      getText: () => editor?.getText() ?? "",
      setContent: (content: string | JSONContent) => {
        editor?.commands.setContent(content);
        markCommitted(content);
      },
      clearContent: () => editor?.commands.clearContent(),
      focus: () => editor?.commands.focus(),
      blur: () => editor?.commands.blur(),
      insertContent: (content: string | JSONContent) => editor?.commands.insertContent(content),
      insertTemplate: (template: { content: string }) => editor?.commands.setContent(template.content),
      exportContent: (format = props.outputFormat ?? "html") => (editor ? outputForFormat(editor, format) : null)
    }),
    [editor, markCommitted, props.outputFormat]
  );

  const toolbar = props.toolbarMode ?? props.toolbar ?? "classic";
  const canvasMode = props.canvasMode ?? (props.theme === "medium" ? "medium" : props.theme === "notion" ? "notion" : "document");

  return (
    <EditorProvider editor={editor}>
      <EditorShell className={clsx("nt-theme", `nt-theme-${props.theme ?? "light"}`, `nt-density-${props.toolbarDensity ?? "comfortable"}`, props.disabled && "is-disabled", props.className)} style={style}>
        <Toolbar editor={editor} mode={toolbar} density={props.toolbarDensity} customItems={props.customToolbarItems} onSave={props.onSave} onImageUpload={props.onImageUpload ?? props.uploadImage} />
        <div className={clsx("nt-editor-frame", props.editorClassName)}>
          {props.bubbleToolbar !== false ? <BubbleToolbar editor={editor} /> : null}
          {props.floatingToolbar !== false ? <FloatingToolbar editor={editor} /> : null}
          {props.slashCommands !== false ? <SlashCommandMenu editor={editor} customCommands={props.customSlashCommands} /> : null}
          <ContextualToolbar editor={editor} />
          <EditorCanvas editor={editor} mode={canvasMode} className={props.contentClassName} />
        </div>
        {props.commandPalette !== false ? (
          <CommandPalette
            editor={editor}
            actions={{
              save: () => editor && props.onSave?.({ editor, ...serializeEditor(editor) })
            }}
          />
        ) : null}
        {props.statusBar !== false ? (
          <footer className="nt-status-bar">
            <span>{stats.words} words</span>
            <span>{stats.characters} characters</span>
            <span>{stats.readingTime} min read</span>
            <span>{stats.paragraphs} blocks</span>
            <span>{stats.blockType}</span>
            <span>{props.outputFormat ?? "html"}</span>
            <span>{props.theme ?? "light"}</span>
            <span>{toolbar || "headless"}</span>
            <ShortcutsDialog />
          </footer>
        ) : null}
      </EditorShell>
    </EditorProvider>
  );
});
