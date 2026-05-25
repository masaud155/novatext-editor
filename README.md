# NovaText Editor

Premium, package-ready React rich text editor built on Tiptap. NovaText is designed as a modern alternative to React Quill: polished by default, customizable for product teams, and structured for future npm publishing as `@novatext/react-editor`.

![NovaText demo screenshot placeholder](./docs/demo-screenshot-placeholder.png)

## Highlights

- Premium React editor UI with classic, ribbon, minimal, floating, and headless toolbar modes
- Canvas modes for clean writing, document pages, Medium-style articles, Notion-style blocks, CMS layouts, and compact admin surfaces
- Tiptap/ProseMirror engine with headings, lists, tasks, links, images, tables, code, blockquotes, callouts, color, highlight, alignment, superscript, and subscript
- Notion-style slash commands and global Cmd/Ctrl+K command palette
- Bubble toolbar, floating insert menu, contextual controls, status bar, shortcut dialog, and Google Docs-style color picker popovers
- Advanced template system with writing, business, developer, marketing, education, and team templates
- Export utilities for HTML, Markdown, JSON, text, downloads, clipboard, and print
- Built-in themes: light, dark, system, minimal, docs, notion, medium, glass, editorial, and compact
- Next.js friendly through client-only dynamic import
- Package-ready structure with ESM, CJS, type declarations, and CSS output

## Installation

```bash
npm install @novatext/react-editor
```

```tsx
import { useState } from "react";
import { NovaTextEditor } from "@novatext/react-editor";
import "@novatext/react-editor/styles.css";

export function App() {
  const [content, setContent] = useState("");

  return (
    <NovaTextEditor
      value={content}
      onChange={setContent}
      placeholder="Start writing..."
      toolbarMode="classic"
      canvasMode="document"
      theme="docs"
      outputFormat="html"
    />
  );
}
```

## Next.js

```tsx
"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import "@novatext/react-editor/styles.css";

const NovaTextEditor = dynamic(
  () => import("@novatext/react-editor").then((mod) => mod.NovaTextEditor),
  { ssr: false }
);

export default function Page() {
  const [content, setContent] = useState("");
  return <NovaTextEditor value={content} onChange={setContent} />;
}
```

## Toolbar Modes

```tsx
<NovaTextEditor toolbarMode="classic" />
<NovaTextEditor toolbarMode="ribbon" />
<NovaTextEditor toolbarMode="minimal" />
<NovaTextEditor toolbar={false} />
```

## Canvas Modes

```tsx
<NovaTextEditor canvasMode="clean" />
<NovaTextEditor canvasMode="document" />
<NovaTextEditor canvasMode="medium" theme="medium" />
<NovaTextEditor canvasMode="notion" theme="notion" />
<NovaTextEditor canvasMode="cms" />
<NovaTextEditor canvasMode="compact" theme="compact" />
```

## Templates

```tsx
import { defaultTemplates } from "@novatext/react-editor";

editorRef.current?.insertTemplate(defaultTemplates[0]);
```

## Exports

```tsx
import { exportToHTML, exportToMarkdown, exportToText } from "@novatext/react-editor";

const html = exportToHTML(editor);
const markdown = exportToMarkdown(editor);
const text = exportToText(editor);
```

## Theme Tokens

```tsx
<NovaTextEditor
  theme="docs"
  themeTokens={{
    accent: "#2563eb",
    radius: "14px",
    fontFamily: "Inter",
    headingFont: "Georgia"
  }}
/>
```

## Image Upload

```tsx
<NovaTextEditor
  onImageUpload={async (file) => {
    const url = await uploadImage(file);
    return url;
  }}
/>
```

## Props API

Core props include `value`, `defaultValue`, `onChange`, `onUpdate`, `onSave`, `placeholder`, `readOnly`, `disabled`, `autoFocus`, `minHeight`, `maxHeight`, `height`, `theme`, `themeTokens`, `accentColor`, `toolbar`, `toolbarMode`, `toolbarDensity`, `canvasMode`, `bubbleToolbar`, `floatingToolbar`, `slashCommands`, `commandPalette`, `statusBar`, `outputFormat`, `extensions`, `plugins`, `templates`, `customToolbarItems`, `customSlashCommands`, `customBlocks`, `uploadImage`, `onImageUpload`, `onExport`, `onError`, and `debounceMs`.

## Ref Methods

```tsx
editorRef.current?.getHTML();
editorRef.current?.getJSON();
editorRef.current?.getMarkdown();
editorRef.current?.getText();
editorRef.current?.setContent("<p>Hello</p>");
editorRef.current?.insertContent("<p>Inserted</p>");
editorRef.current?.insertTemplate(defaultTemplates[0]);
editorRef.current?.exportContent("markdown");
editorRef.current?.clearContent();
editorRef.current?.focus();
editorRef.current?.blur();
```

## Plugin System

```tsx
const plugin = {
  name: "custom-callout",
  extensions: [],
  toolbarItems: [],
  slashCommands: [],
  exportHandlers: {}
};

<NovaTextEditor plugins={[plugin]} />;
```

## Folder Structure

```txt
src/
  package/    Reusable editor library, types, themes, commands, templates, utilities
  demo/       Demo-only app pages, settings, localStorage, examples, custom templates
  components/ Shared demo UI primitives
```

## Development

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

## Package Build

The package build uses `tsup` and emits:

- `dist/index.js`
- `dist/index.cjs`
- `dist/index.d.ts`
- `dist/styles.css`

## Roadmap

- Drag handles and block movement persistence
- Dedicated image resize handles and captions
- Table caption/style preset commands
- Collaboration adapter
- DOCX/PDF export adapters
- Formal accessibility and Playwright coverage

## License

MIT
