import * as react from 'react';
import { Editor, Extension, JSONContent } from '@tiptap/react';
import * as _tiptap_extension_underline from '@tiptap/extension-underline';
import * as _tiptap_core from '@tiptap/core';
import { Node } from '@tiptap/core';
import * as _tiptap_extension_image from '@tiptap/extension-image';
import * as react_jsx_runtime from 'react/jsx-runtime';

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

type ThemeName = "light" | "dark" | "system" | "minimal" | "glass" | "docs" | "notion" | "medium" | "editorial" | "compact";
interface ThemeTokens {
    accent: string;
    background: string;
    surface: string;
    surfaceMuted: string;
    border: string;
    text: string;
    mutedText: string;
    foreground: string;
    muted: string;
    toolbarBackground: string;
    editorBackground: string;
    popoverBackground: string;
    headingFont: string;
    radius: string;
    fontFamily: string;
    shadow: string;
}
declare const themeTokenMap: Record<Exclude<ThemeName, "system">, ThemeTokens>;

type NovaOutputFormat = "html" | "json" | "markdown" | "text";
type NovaCanvasMode = "clean" | "document" | "medium" | "notion" | "cms" | "compact";
type NovaToolbarDensity = "comfortable" | "compact" | "minimal";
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
    insertContent: (content: string | JSONContent) => void;
    insertTemplate: (template: {
        content: string;
    }) => void;
    exportContent: (format?: NovaOutputFormat) => string | JSONContent | null;
}
interface SlashCommandItem {
    id: string;
    title: string;
    description: string;
    icon?: React.ReactNode;
    keywords?: string[];
    category?: string;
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
    toolbarMode?: ToolbarMode | false;
    toolbarDensity?: NovaToolbarDensity;
    canvasMode?: NovaCanvasMode;
    bubbleToolbar?: boolean;
    floatingToolbar?: boolean;
    slashCommands?: boolean;
    commandPalette?: boolean;
    statusBar?: boolean;
    outputFormat?: NovaOutputFormat;
    extensions?: Extension[];
    plugins?: NovaTextPlugin[];
    templates?: Array<{
        id: string;
        title: string;
        content: string;
    }>;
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

type NovaTemplateCategory = "writing" | "business" | "developer" | "marketing" | "education" | "team";
interface NovaTemplate {
    id: string;
    title: string;
    description: string;
    category: NovaTemplateCategory;
    useCase: string;
    difficulty: "Beginner" | "Intermediate" | "Advanced";
    estimatedMinutes: number;
    icon: string;
    tags: string[];
    content: string;
}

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

declare const defaultTemplates: NovaTemplate[];

declare function getTemplates(category?: NovaTemplateCategory): NovaTemplate[];
declare function findTemplate(id: string, templates?: NovaTemplate[]): NovaTemplate | undefined;
declare function searchTemplates(query: string, templates?: NovaTemplate[]): NovaTemplate[];

declare function insertTemplate(editor: Editor | null, template: NovaTemplate): boolean;
declare function templateToPreview(template: NovaTemplate): string;

declare function resolveThemeTokens(theme?: ThemeName, overrides?: Partial<ThemeTokens>, accentColor?: string): {
    accent: string;
    background: string;
    surface: string;
    surfaceMuted: string;
    border: string;
    text: string;
    mutedText: string;
    foreground: string;
    muted: string;
    toolbarBackground: string;
    editorBackground: string;
    popoverBackground: string;
    headingFont: string;
    radius: string;
    fontFamily: string;
    shadow: string;
};

interface NovaCommand {
    id: string;
    category: "Editor" | "Formatting" | "Insert" | "View" | "Export" | "Docs";
    title: string;
    description: string;
    icon?: React.ReactNode;
    keywords?: string[];
    run: (editor: Editor | null) => void;
}
declare function getCommandRegistry(actions?: {
    openTemplates?: () => void;
    openDocs?: () => void;
    toggleTheme?: () => void;
    save?: () => void;
}): NovaCommand[];

interface CommandPaletteProps {
    editor: Editor | null;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    actions?: Parameters<typeof getCommandRegistry>[0];
}
declare function CommandPalette({ editor, open: controlledOpen, onOpenChange, actions }: CommandPaletteProps): react_jsx_runtime.JSX.Element;

export { CalloutExtension, CommandPalette, type NovaCanvasMode, type NovaEditorStats, type NovaExportContext, type NovaKeyboardShortcut, type NovaOutputFormat, type NovaTemplate, type NovaTemplateCategory, NovaTextEditor, type NovaTextEditorHandle, type NovaTextEditorProps, type NovaTextPlugin, type NovaToolbarDensity, type NovaToolbarItem, ResizableImageExtension, type SlashCommandItem, type ThemeName, type ThemeTokens, type ToolbarMode, copyEditorOutput, createEditorExtensions, defaultTemplates, downloadEditorOutput, exportToHTML, exportToJSON, exportToMarkdown, exportToText, findTemplate, getCommandRegistry, getTemplates, htmlToMarkdown, insertTemplate, isValidUrl, resolveThemeTokens, searchTemplates, templateToPreview, themeTokenMap };
