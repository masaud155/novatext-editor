import { useMemo } from "react";
import { useEditor } from "@tiptap/react";
import type { NovaTextEditorProps } from "../types/editor.types";
import { createEditorExtensions } from "../extensions/createEditorExtensions";
import { outputForFormat, serializeEditor } from "../utils/contentUtils";

export function useNovaEditor(props: NovaTextEditorProps) {
  const pluginExtensions = useMemo(() => props.plugins?.flatMap((plugin) => plugin.extensions ?? []) ?? [], [props.plugins]);
  const extensions = useMemo(
    () => createEditorExtensions(props.placeholder, [...pluginExtensions, ...(props.extensions ?? [])]),
    [pluginExtensions, props.extensions, props.placeholder]
  );

  return useEditor({
    extensions,
    content: props.value ?? props.defaultValue ?? "",
    autofocus: props.autoFocus,
    editable: !props.readOnly && !props.disabled,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: "nt-prose",
        "aria-label": props.placeholder ?? "NovaText rich text editor"
      }
    },
    onUpdate: ({ editor }) => {
      try {
        const serialized = serializeEditor(editor);
        const format = props.outputFormat ?? "html";
        const output = outputForFormat(editor, format);
        props.onChange?.(typeof output === "string" ? output : JSON.stringify(output), editor);
        props.onUpdate?.({ editor, ...serialized });
      } catch (error) {
        props.onError?.(error instanceof Error ? error : new Error("Editor update failed"));
      }
    },
    onCreate: ({ editor }) => {
      if (props.disabled || props.readOnly) editor.setEditable(false);
    }
  });
}
