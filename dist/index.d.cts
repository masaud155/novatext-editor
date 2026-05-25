import * as react from 'react';
import { Editor, Extension, JSONContent } from '@tiptap/react';
import * as _tiptap_extension_underline from '@tiptap/extension-underline';
import * as _tiptap_core from '@tiptap/core';
import { Node } from '@tiptap/core';
import * as _tiptap_extension_image from '@tiptap/extension-image';

type ToolbarMode = "classic" | "floating" | "ribbon" | "minimal" | "none";
interface NovaToolbarItem {
    id: string;
    label: string;
    icon?: React.ReactNode;
    group?: string;
    isActive?: (editor: Editor) => boolean;
    isDisabled?: (editor: Editor) => boolean;
    run: (editor: Editor) => void;
}

interface NovaExportContext {
    editor: Editor;
    html: string;
    text: string;
    markdown: string;
}
interface NovaKeyboardShortcut {
    key: string;
    label: string;
    run: (editor: Editor) => boolean | void;
}
interface NovaTextPlugin {
    name: string;
    extensions?: Extension[];
    toolbarItems?: NovaToolbarItem[];
    slashCommands?: SlashCommandItem[];
    keyboardShortcuts?: NovaKeyboardShortcut[];
    exportHandlers?: Record<string, (context: NovaExportContext) => unknown>;
}

type ThemeName = "light" | "dark" | "system" | "minimal" | "glass" | "docs" | "notion";
interface ThemeTokens {
    accent: string;
    background: string;
    surface: string;
    surfaceMuted: string;
    border: string;
    text: string;
    mutedText: string;
    radius: string;
    fontFamily: string;
    shadow: string;
}

type NovaOutputFormat = "html" | "json" | "markdown" | "text";
interface NovaTextEditorHandle {
    editor: Editor | null;
    getHTML: () => string;
    getJSON: () => JSONContent | null;
    getMarkdown: () => string;
    getText: () => string;
    setContent: (content: string | JSONContent) => void;
    clearContent: () => void;
    focus: () => void;
    blur: () => void;
}
interface SlashCommandItem {
    id: string;
    title: string;
    description: string;
    icon?: React.ReactNode;
    keywords?: string[];
    run: (editor: Editor) => void;
}
interface NovaEditorStats {
    words: number;
    characters: number;
    paragraphs: number;
    readingTime: number;
    blockType: string;
}
interface NovaTextEditorProps {
    value?: string | JSONContent;
    defaultValue?: string | JSONContent;
    onChange?: (content: string, editor: Editor) => void;
    onUpdate?: (payload: {
        editor: Editor;
        html: string;
        json: JSONContent;
        text: string;
        markdown: string;
    }) => void;
    onSave?: (payload: {
        editor: Editor;
        html: string;
        json: JSONContent;
        text: string;
        markdown: string;
    }) => void;
    placeholder?: string;
    readOnly?: boolean;
    disabled?: boolean;
    autoFocus?: boolean;
    minHeight?: number | string;
    maxHeight?: number | string;
    height?: number | string;
    className?: string;
    editorClassName?: string;
    contentClassName?: string;
    theme?: ThemeName;
    accentColor?: string;
    themeTokens?: Partial<ThemeTokens>;
    toolbar?: ToolbarMode | false;
    bubbleToolbar?: boolean;
    floatingToolbar?: boolean;
    slashCommands?: boolean;
    statusBar?: boolean;
    outputFormat?: NovaOutputFormat;
    extensions?: Extension[];
    plugins?: NovaTextPlugin[];
    customToolbarItems?: NovaToolbarItem[];
    customSlashCommands?: SlashCommandItem[];
    customBlocks?: SlashCommandItem[];
    uploadImage?: (file: File) => Promise<string>;
    onImageUpload?: (file: File) => Promise<string>;
    onExport?: (format: NovaOutputFormat, value: string | JSONContent) => void;
    onError?: (error: Error) => void;
    debounceMs?: number;
}

declare const NovaTextEditor: react.ForwardRefExoticComponent<NovaTextEditorProps & react.RefAttributes<NovaTextEditorHandle>>;

declare function createEditorExtensions(placeholder?: string, extraExtensions?: Extension[]): (Extension<any, any> | _tiptap_core.Node<any, any> | _tiptap_core.Mark<_tiptap_extension_underline.UnderlineOptions, any>)[];

type CalloutKind = "info" | "warning" | "success" | "error";
declare const CalloutExtension: Node<any, any>;
declare module "@tiptap/core" {
    interface Commands<ReturnType> {
        callout: {
            setCallout: (kind?: CalloutKind) => ReturnType;
        };
    }
}

declare const ResizableImageExtension: _tiptap_core.Node<_tiptap_extension_image.ImageOptions, any>;

declare function exportToHTML(editor: Editor): string;
declare function exportToMarkdown(editor: Editor): string;
declare function exportToText(editor: Editor): string;
declare function exportToJSON(editor: Editor): _tiptap_core.JSONContent;
declare function copyEditorOutput(editor: Editor, format: "html" | "markdown" | "text"): Promise<boolean>;
declare function downloadEditorOutput(editor: Editor, format: "html" | "markdown" | "text" | "json"): void;

declare function htmlToMarkdown(html: string): string;

declare function isValidUrl(value: string): boolean;

export { CalloutExtension, type NovaEditorStats, type NovaExportContext, type NovaKeyboardShortcut, type NovaOutputFormat, NovaTextEditor, type NovaTextEditorHandle, type NovaTextEditorProps, type NovaTextPlugin, type NovaToolbarItem, ResizableImageExtension, type SlashCommandItem, type ThemeName, type ThemeTokens, type ToolbarMode, copyEditorOutput, createEditorExtensions, downloadEditorOutput, exportToHTML, exportToJSON, exportToMarkdown, exportToText, htmlToMarkdown, isValidUrl };
