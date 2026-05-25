"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/package/index.ts
var index_exports = {};
__export(index_exports, {
  CalloutExtension: () => CalloutExtension,
  CommandPalette: () => CommandPalette,
  NovaTextEditor: () => NovaTextEditor,
  ResizableImageExtension: () => ResizableImageExtension,
  copyEditorOutput: () => copyEditorOutput,
  createEditorExtensions: () => createEditorExtensions,
  defaultTemplates: () => defaultTemplates,
  downloadEditorOutput: () => downloadEditorOutput,
  exportToHTML: () => exportToHTML,
  exportToJSON: () => exportToJSON,
  exportToMarkdown: () => exportToMarkdown,
  exportToText: () => exportToText,
  findTemplate: () => findTemplate,
  getCommandRegistry: () => getCommandRegistry,
  getTemplates: () => getTemplates,
  htmlToMarkdown: () => htmlToMarkdown,
  insertTemplate: () => insertTemplate,
  isValidUrl: () => isValidUrl,
  resolveThemeTokens: () => resolveThemeTokens,
  searchTemplates: () => searchTemplates,
  templateToPreview: () => templateToPreview,
  themeTokenMap: () => themeTokenMap
});
module.exports = __toCommonJS(index_exports);

// src/package/editor/NovaTextEditor.tsx
var import_react14 = require("react");
var import_clsx5 = require("clsx");

// src/package/editor/EditorProvider.tsx
var import_react = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
var NovaEditorContext = (0, import_react.createContext)(null);
function EditorProvider({ editor, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NovaEditorContext.Provider, { value: editor, children });
}

// src/package/editor/EditorShell.tsx
var import_clsx = require("clsx");
var import_jsx_runtime2 = require("react/jsx-runtime");
function EditorShell({ children, className, style }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("section", { className: (0, import_clsx.clsx)("nt-editor-shell", className), style, children });
}

// src/package/editor/EditorCanvas.tsx
var import_clsx3 = require("clsx");

// src/package/editor/EditorViewport.tsx
var import_react2 = require("@tiptap/react");
var import_clsx2 = require("clsx");
var import_jsx_runtime3 = require("react/jsx-runtime");
function EditorViewport({ editor, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: (0, import_clsx2.clsx)("nt-viewport", className), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_react2.EditorContent, { editor }) });
}

// src/package/editor/EditorCanvas.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
function EditorCanvas({ editor, mode = "document", title = "Untitled draft", className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: (0, import_clsx3.clsx)("nt-canvas", `nt-canvas-${mode}`, className), children: [
    mode === "cms" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "nt-cms-meta", "aria-label": "CMS metadata preview", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("input", { placeholder: "Post title", defaultValue: title }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("input", { placeholder: "SEO title" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("input", { placeholder: "Tags" })
      ] })
    ] }) : null,
    mode === "medium" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "nt-medium-title", children: title }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(EditorViewport, { editor })
  ] });
}

// src/package/toolbars/Toolbar.tsx
var import_lucide_react5 = require("lucide-react");

// src/package/controls/ColorPicker.tsx
var import_react3 = require("react");
var import_lucide_react = require("lucide-react");
var import_framer_motion = require("framer-motion");

// src/package/toolbars/ToolbarButton.tsx
var import_clsx4 = require("clsx");
var import_jsx_runtime5 = require("react/jsx-runtime");
function ToolbarButton({ icon, label, active, className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    "button",
    {
      type: "button",
      className: (0, import_clsx4.clsx)("nt-toolbar-button", active && "is-active", className),
      "aria-label": label,
      title: label,
      "aria-pressed": active,
      ...props,
      children: icon
    }
  );
}

// src/package/controls/ColorPicker.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
var COLOR_GROUPS = [
  { label: "Neutral", colors: ["#111827", "#374151", "#6b7280", "#d1d5db", "#f8fafc"] },
  { label: "Bright", colors: ["#ef4444", "#f97316", "#eab308", "#22c55e", "#06b6d4", "#2563eb", "#7c3aed", "#db2777"] },
  { label: "Soft", colors: ["#fee2e2", "#ffedd5", "#fef3c7", "#dcfce7", "#cffafe", "#dbeafe", "#ede9fe", "#fce7f3"] },
  { label: "Dark", colors: ["#7f1d1d", "#7c2d12", "#713f12", "#14532d", "#164e63", "#1e3a8a", "#4c1d95", "#831843"] }
];
var BRAND_COLORS = ["#2563eb", "#0891b2", "#0f766e", "#be123c"];
function ColorPicker({ label, value, onChange }) {
  const [open, setOpen] = (0, import_react3.useState)(false);
  const [custom, setCustom] = (0, import_react3.useState)(value ?? "#2563eb");
  const [recent, setRecent] = (0, import_react3.useState)([]);
  const popoverRef = (0, import_react3.useRef)(null);
  (0, import_react3.useEffect)(() => {
    if (!open) return;
    const handle = (event) => {
      if (event instanceof KeyboardEvent && event.key === "Escape") setOpen(false);
      if (event instanceof MouseEvent && popoverRef.current && !popoverRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handle);
    document.addEventListener("keydown", handle);
    return () => {
      document.removeEventListener("mousedown", handle);
      document.removeEventListener("keydown", handle);
    };
  }, [open]);
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "nt-popover-wrap", ref: popoverRef, children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react.Palette, { size: 16 }), label, active: open, onClick: () => setOpen((next) => !next) }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_framer_motion.AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_framer_motion.motion.div, { className: "nt-color-popover", initial: { opacity: 0, y: 6 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: 6 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "nt-popover-title", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: label }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("i", { style: { background: value ?? "transparent" }, "aria-label": "Current color" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", "aria-label": "Close color picker", onClick: () => setOpen(false), children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react.X, { size: 14 }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { className: "nt-color-none", type: "button", onClick: () => onChange(void 0), children: "None" }),
      [{ label: "Brand", colors: BRAND_COLORS }, ...recent.length ? [{ label: "Recent", colors: recent }] : [], ...COLOR_GROUPS].map((group) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "nt-color-section", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("strong", { children: group.label }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "nt-color-grid", children: group.colors.map((color) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "button",
          {
            type: "button",
            className: "nt-color-swatch",
            style: { background: color },
            "aria-label": `Use ${color}`,
            onClick: () => {
              setRecent((items) => [color, ...items.filter((item) => item !== color)].slice(0, 6));
              onChange(color);
            },
            children: value === color ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react.Check, { size: 13 }) : null
          },
          `${group.label}-${color}`
        )) })
      ] }, group.label)),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "nt-color-custom", children: [
        "Custom",
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "input",
          {
            type: "color",
            value: custom,
            onChange: (event) => {
              setCustom(event.target.value);
              onChange(event.target.value);
            }
          }
        )
      ] })
    ] }) })
  ] });
}

// src/package/controls/ExportMenu.tsx
var import_lucide_react2 = require("lucide-react");

// src/package/utils/markdownUtils.ts
function htmlToMarkdown(html) {
  if (!html) return "";
  const doc = typeof window !== "undefined" ? new DOMParser().parseFromString(html, "text/html") : null;
  if (!doc) return html.replace(/<[^>]+>/g, "");
  const walk = (node) => {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent ?? "";
    if (!(node instanceof HTMLElement)) return Array.from(node.childNodes).map(walk).join("");
    const content = Array.from(node.childNodes).map(walk).join("");
    switch (node.tagName.toLowerCase()) {
      case "h1":
        return `# ${content}

`;
      case "h2":
        return `## ${content}

`;
      case "h3":
        return `### ${content}

`;
      case "h4":
        return `#### ${content}

`;
      case "blockquote":
        return `> ${content.trim()}

`;
      case "pre":
        return `\`\`\`
${node.textContent ?? ""}
\`\`\`

`;
      case "strong":
      case "b":
        return `**${content}**`;
      case "em":
      case "i":
        return `_${content}_`;
      case "s":
        return `~~${content}~~`;
      case "code":
        return `\`${content}\``;
      case "a":
        return `[${content}](${node.getAttribute("href") ?? ""})`;
      case "li":
        return `- ${content.trim()}
`;
      case "hr":
        return "\n---\n\n";
      case "img":
        return `![${node.getAttribute("alt") ?? ""}](${node.getAttribute("src") ?? ""})`;
      case "p":
        return `${content}

`;
      case "br":
        return "\n";
      default:
        return content;
    }
  };
  return Array.from(doc.body.childNodes).map(walk).join("").replace(/\n{3,}/g, "\n\n").trim();
}

// src/package/utils/contentUtils.ts
function serializeEditor(editor) {
  return {
    html: editor.getHTML(),
    json: editor.getJSON(),
    text: editor.getText(),
    markdown: htmlToMarkdown(editor.getHTML())
  };
}
function outputForFormat(editor, format) {
  const content = serializeEditor(editor);
  if (format === "json") return content.json;
  return content[format];
}

// src/package/utils/htmlUtils.ts
function isValidUrl(value) {
  try {
    const url = new URL(value);
    return ["http:", "https:", "mailto:", "tel:"].includes(url.protocol);
  } catch {
    return false;
  }
}
function downloadTextFile(filename, content, type = "text/plain") {
  if (typeof document === "undefined") return;
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

// src/package/utils/exportUtils.ts
function exportToHTML(editor) {
  return serializeEditor(editor).html;
}
function exportToMarkdown(editor) {
  return serializeEditor(editor).markdown;
}
function exportToText(editor) {
  return serializeEditor(editor).text;
}
function exportToJSON(editor) {
  return serializeEditor(editor).json;
}
async function copyEditorOutput(editor, format) {
  if (typeof navigator === "undefined" || !navigator.clipboard) return false;
  const payload = format === "html" ? exportToHTML(editor) : format === "markdown" ? exportToMarkdown(editor) : exportToText(editor);
  await navigator.clipboard.writeText(payload);
  return true;
}
function downloadEditorOutput(editor, format) {
  const extension = format === "markdown" ? "md" : format;
  const content = format === "json" ? JSON.stringify(exportToJSON(editor), null, 2) : format === "html" ? exportToHTML(editor) : format === "markdown" ? exportToMarkdown(editor) : exportToText(editor);
  downloadTextFile(`novatext-export.${extension}`, content, format === "html" ? "text/html" : "text/plain");
}

// src/package/controls/ExportMenu.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
function ExportMenu({ editor }) {
  if (!editor) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "nt-export-menu", "aria-label": "Export tools", children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", onClick: () => copyEditorOutput(editor, "html"), children: "Copy HTML" }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", onClick: () => copyEditorOutput(editor, "markdown"), children: "Copy MD" }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", onClick: () => copyEditorOutput(editor, "text"), children: "Copy Text" }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { type: "button", "aria-label": "Download markdown", onClick: () => downloadEditorOutput(editor, "markdown"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_lucide_react2.Download, { size: 14 }),
      " .md"
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { type: "button", "aria-label": "Print", onClick: () => typeof window !== "undefined" && window.print(), children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_lucide_react2.Printer, { size: 14 }),
      " Print"
    ] })
  ] });
}

// src/package/controls/ImageDialog.tsx
var import_react4 = require("react");
var import_lucide_react3 = require("lucide-react");
var import_jsx_runtime8 = require("react/jsx-runtime");
function ImageDialog({ editor, onImageUpload }) {
  const [url, setUrl] = (0, import_react4.useState)("");
  const [alt, setAlt] = (0, import_react4.useState)("");
  const [error, setError] = (0, import_react4.useState)("");
  const inputRef = (0, import_react4.useRef)(null);
  const insert = (src) => {
    if (!src.trim()) return;
    editor?.chain().focus().setImage({ src, alt }).run();
    setUrl("");
    setAlt("");
  };
  const upload = async (file) => {
    if (!file || !onImageUpload) return;
    try {
      insert(await onImageUpload(file));
    } catch {
      setError("Image upload failed.");
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "nt-inline-form nt-image-form", children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_lucide_react3.ImagePlus, { size: 15 }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("input", { value: url, onChange: (event) => setUrl(event.target.value), placeholder: "Image URL", "aria-label": "Image URL" }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("input", { value: alt, onChange: (event) => setAlt(event.target.value), placeholder: "Alt text", "aria-label": "Image alt text" }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", onClick: () => insert(url), children: "Insert" }),
    onImageUpload ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("input", { ref: inputRef, hidden: true, type: "file", accept: "image/*", onChange: (event) => upload(event.target.files?.[0]) }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", "aria-label": "Upload image", onClick: () => inputRef.current?.click(), children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_lucide_react3.Upload, { size: 14 }) })
    ] }) : null,
    error ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "nt-form-error", children: error }) : null
  ] });
}

// src/package/controls/LinkDialog.tsx
var import_react5 = require("react");
var import_lucide_react4 = require("lucide-react");
var import_jsx_runtime9 = require("react/jsx-runtime");
function LinkDialog({ editor }) {
  const [url, setUrl] = (0, import_react5.useState)("");
  const [error, setError] = (0, import_react5.useState)("");
  const apply = () => {
    if (!editor) return;
    if (!isValidUrl(url)) {
      setError("Enter a valid URL.");
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
    setError("");
  };
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "nt-inline-form", children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react4.Link2, { size: 15 }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("input", { value: url, onChange: (event) => setUrl(event.target.value), placeholder: "https://example.com", "aria-label": "Link URL" }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", onClick: apply, children: "Apply" }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", "aria-label": "Remove link", onClick: () => editor?.chain().focus().unsetLink().run(), children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react4.Unlink, { size: 14 }) }),
    error ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "nt-form-error", children: error }) : null
  ] });
}

// src/package/controls/TableControls.tsx
var import_jsx_runtime10 = require("react/jsx-runtime");
function TableControls({ editor }) {
  if (!editor) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "nt-table-controls", "aria-label": "Table controls", children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", onClick: () => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run(), children: "Table" }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", onClick: () => editor.chain().focus().addRowAfter().run(), children: "Row" }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", onClick: () => editor.chain().focus().addColumnAfter().run(), children: "Column" }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", onClick: () => editor.chain().focus().toggleHeaderRow().run(), children: "Header" }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", onClick: () => editor.chain().focus().deleteTable().run(), children: "Delete" })
  ] });
}

// src/package/toolbars/ToolbarGroup.tsx
var import_jsx_runtime11 = require("react/jsx-runtime");
function ToolbarGroup({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "nt-toolbar-group", role: "group", children });
}

// src/package/toolbars/Toolbar.tsx
var import_jsx_runtime12 = require("react/jsx-runtime");
function Toolbar({ editor, mode, density = "comfortable", customItems = [], onSave, onImageUpload }) {
  if (!editor || mode === false || mode === "none") return null;
  const minimal = mode === "minimal";
  const ribbon = mode === "ribbon";
  const run = (command2) => command2();
  const save = () => onSave?.({ editor, html: editor.getHTML(), json: editor.getJSON(), text: editor.getText(), markdown: "" });
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: `nt-toolbar nt-toolbar-${mode} nt-toolbar-density-${density}`, "aria-label": "Editor toolbar", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(ToolbarGroup, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.Undo2, { size: 16 }), label: "Undo", onClick: () => run(() => editor.chain().focus().undo().run()) }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.Redo2, { size: 16 }), label: "Redo", onClick: () => run(() => editor.chain().focus().redo().run()) }),
      onSave ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.Save, { size: 16 }), label: "Save", onClick: save }) : null
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(ToolbarGroup, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.Pilcrow, { size: 16 }), label: "Paragraph", active: editor.isActive("paragraph"), onClick: () => editor.chain().focus().setParagraph().run() }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.Heading1, { size: 16 }), label: "Heading 1", active: editor.isActive("heading", { level: 1 }), onClick: () => editor.chain().focus().toggleHeading({ level: 1 }).run() }),
      !minimal ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.Heading2, { size: 16 }), label: "Heading 2", active: editor.isActive("heading", { level: 2 }), onClick: () => editor.chain().focus().toggleHeading({ level: 2 }).run() }) : null,
      !minimal ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.Heading3, { size: 16 }), label: "Heading 3", active: editor.isActive("heading", { level: 3 }), onClick: () => editor.chain().focus().toggleHeading({ level: 3 }).run() }) : null
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(ToolbarGroup, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.Bold, { size: 16 }), label: "Bold", active: editor.isActive("bold"), onClick: () => editor.chain().focus().toggleBold().run() }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.Italic, { size: 16 }), label: "Italic", active: editor.isActive("italic"), onClick: () => editor.chain().focus().toggleItalic().run() }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.Underline, { size: 16 }), label: "Underline", active: editor.isActive("underline"), onClick: () => editor.chain().focus().toggleUnderline().run() }),
      !minimal ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.Strikethrough, { size: 16 }), label: "Strike", active: editor.isActive("strike"), onClick: () => editor.chain().focus().toggleStrike().run() }) : null,
      !minimal ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.Code, { size: 16 }), label: "Inline code", active: editor.isActive("code"), onClick: () => editor.chain().focus().toggleCode().run() }) : null,
      !minimal ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.Superscript, { size: 16 }), label: "Superscript", active: editor.isActive("superscript"), onClick: () => editor.chain().focus().toggleSuperscript().run() }) : null,
      !minimal ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.Subscript, { size: 16 }), label: "Subscript", active: editor.isActive("subscript"), onClick: () => editor.chain().focus().toggleSubscript().run() }) : null
    ] }),
    !minimal ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(ToolbarGroup, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ColorPicker, { label: "Text color", onChange: (color) => color ? editor.chain().focus().setColor(color).run() : editor.chain().focus().unsetColor().run() }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ColorPicker, { label: "Highlight color", onChange: (color) => color ? editor.chain().focus().toggleHighlight({ color }).run() : editor.chain().focus().unsetHighlight().run() }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.Highlighter, { size: 16 }), label: "Clear formatting", onClick: () => editor.chain().focus().unsetAllMarks().clearNodes().run() })
    ] }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(ToolbarGroup, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.List, { size: 16 }), label: "Bullet list", active: editor.isActive("bulletList"), onClick: () => editor.chain().focus().toggleBulletList().run() }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.ListOrdered, { size: 16 }), label: "Numbered list", active: editor.isActive("orderedList"), onClick: () => editor.chain().focus().toggleOrderedList().run() }),
      !minimal ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.ListChecks, { size: 16 }), label: "Task list", active: editor.isActive("taskList"), onClick: () => editor.chain().focus().toggleTaskList().run() }) : null,
      !minimal ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.Quote, { size: 16 }), label: "Quote", active: editor.isActive("blockquote"), onClick: () => editor.chain().focus().toggleBlockquote().run() }) : null,
      !minimal ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.Minus, { size: 16 }), label: "Divider", onClick: () => editor.chain().focus().setHorizontalRule().run() }) : null
    ] }),
    !minimal ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(ToolbarGroup, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.AlignLeft, { size: 16 }), label: "Align left", onClick: () => editor.chain().focus().setTextAlign("left").run() }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.AlignCenter, { size: 16 }), label: "Align center", onClick: () => editor.chain().focus().setTextAlign("center").run() }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.AlignRight, { size: 16 }), label: "Align right", onClick: () => editor.chain().focus().setTextAlign("right").run() }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.AlignJustify, { size: 16 }), label: "Justify", onClick: () => editor.chain().focus().setTextAlign("justify").run() }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.Eraser, { size: 16 }), label: "Unset alignment", onClick: () => editor.chain().focus().unsetTextAlign().run() })
    ] }) : null,
    ribbon ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "nt-toolbar-ribbon-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(LinkDialog, { editor }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ImageDialog, { editor, onImageUpload }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(TableControls, { editor }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ExportMenu, { editor }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("button", { type: "button", onClick: () => editor.chain().focus().setCallout("info").run(), children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.Table, { size: 14 }),
        " Callout"
      ] })
    ] }) : null,
    customItems.length ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ToolbarGroup, { children: customItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ToolbarButton, { icon: item.icon, label: item.label, active: item.isActive?.(editor), disabled: item.isDisabled?.(editor), onClick: () => item.run(editor) }, item.id)) }) : null
  ] });
}

// src/package/toolbars/BubbleToolbar.tsx
var import_react6 = require("@tiptap/react");
var import_lucide_react6 = require("lucide-react");
var import_jsx_runtime13 = require("react/jsx-runtime");
function BubbleToolbar({ editor }) {
  if (!editor) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_react6.BubbleMenu, { editor, tippyOptions: { duration: 140 }, children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "nt-bubble-toolbar", children: [
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_lucide_react6.Bold, { size: 15 }), label: "Bold", active: editor.isActive("bold"), onClick: () => editor.chain().focus().toggleBold().run() }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_lucide_react6.Italic, { size: 15 }), label: "Italic", active: editor.isActive("italic"), onClick: () => editor.chain().focus().toggleItalic().run() }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_lucide_react6.Underline, { size: 15 }), label: "Underline", active: editor.isActive("underline"), onClick: () => editor.chain().focus().toggleUnderline().run() }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_lucide_react6.Strikethrough, { size: 15 }), label: "Strike", active: editor.isActive("strike"), onClick: () => editor.chain().focus().toggleStrike().run() }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_lucide_react6.Link2, { size: 15 }), label: "Link", onClick: () => editor.chain().focus().setLink({ href: "https://" }).run() }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(ColorPicker, { label: "Text color", onChange: (color) => color ? editor.chain().focus().setColor(color).run() : editor.chain().focus().unsetColor().run() }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_lucide_react6.Code, { size: 15 }), label: "Inline code", onClick: () => editor.chain().focus().toggleCode().run() }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_lucide_react6.MessageSquare, { size: 15 }), label: "Comment placeholder", disabled: true }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(ToolbarButton, { icon: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_lucide_react6.Eraser, { size: 15 }), label: "Clear formatting", onClick: () => editor.chain().focus().unsetAllMarks().run() })
  ] }) });
}

// src/package/toolbars/FloatingToolbar.tsx
var import_react7 = require("@tiptap/react");
var import_lucide_react7 = require("lucide-react");
var import_jsx_runtime14 = require("react/jsx-runtime");
function FloatingToolbar({ editor }) {
  if (!editor) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_react7.FloatingMenu, { editor, tippyOptions: { duration: 140 }, children: /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "nt-floating-toolbar", children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("button", { type: "button", "aria-label": "Insert menu", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_lucide_react7.Plus, { size: 15 }) }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("button", { type: "button", onClick: () => editor.chain().focus().setParagraph().run(), children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_lucide_react7.Pilcrow, { size: 14 }),
      " Text"
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("button", { type: "button", onClick: () => editor.chain().focus().toggleBulletList().run(), children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_lucide_react7.List, { size: 14 }),
      " List"
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("button", { type: "button", onClick: () => editor.chain().focus().toggleBlockquote().run(), children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_lucide_react7.Quote, { size: 14 }),
      " Quote"
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("button", { type: "button", onClick: () => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run(), children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_lucide_react7.Table2, { size: 14 }),
      " Table"
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("button", { type: "button", onClick: () => editor.chain().focus().setImage({ src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80" }).run(), children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_lucide_react7.ImagePlus, { size: 14 }),
      " Image"
    ] })
  ] }) });
}

// src/package/toolbars/SlashCommandMenu.tsx
var import_react8 = require("react");
var import_lucide_react8 = require("lucide-react");
var import_framer_motion2 = require("framer-motion");
var import_jsx_runtime15 = require("react/jsx-runtime");
function defaultSlashCommands(editor) {
  return [
    { id: "text", category: "Basic", title: "Text", description: "Plain paragraph", icon: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_lucide_react8.Text, { size: 16 }), run: () => editor.chain().focus().setParagraph().run() },
    { id: "h1", category: "Basic", title: "Heading 1", description: "Large section heading", icon: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_lucide_react8.Heading1, { size: 16 }), run: () => editor.chain().focus().toggleHeading({ level: 1 }).run() },
    { id: "h2", category: "Basic", title: "Heading 2", description: "Medium section heading", icon: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_lucide_react8.Heading2, { size: 16 }), run: () => editor.chain().focus().toggleHeading({ level: 2 }).run() },
    { id: "bullet", category: "Basic", title: "Bullet list", description: "Unordered list", icon: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_lucide_react8.List, { size: 16 }), run: () => editor.chain().focus().toggleBulletList().run() },
    { id: "ordered", category: "Basic", title: "Numbered list", description: "Ordered list", icon: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_lucide_react8.ListOrdered, { size: 16 }), run: () => editor.chain().focus().toggleOrderedList().run() },
    { id: "tasks", category: "Basic", title: "Task list", description: "Checklist with nested tasks", icon: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_lucide_react8.ListChecks, { size: 16 }), run: () => editor.chain().focus().toggleTaskList().run() },
    { id: "quote", category: "Blocks", title: "Quote", description: "Blockquote", icon: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_lucide_react8.Quote, { size: 16 }), run: () => editor.chain().focus().toggleBlockquote().run() },
    { id: "code", category: "Blocks", title: "Code block", description: "Preformatted code", icon: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_lucide_react8.Code, { size: 16 }), run: () => editor.chain().focus().toggleCodeBlock().run() },
    { id: "divider", category: "Blocks", title: "Divider", description: "Horizontal rule", icon: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_lucide_react8.Minus, { size: 16 }), run: () => editor.chain().focus().setHorizontalRule().run() },
    { id: "callout", category: "Blocks", title: "Warning", description: "Callout block", icon: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_lucide_react8.TriangleAlert, { size: 16 }), run: () => editor.chain().focus().setCallout("warning").run() },
    { id: "image", category: "Media", title: "Image", description: "Insert sample image", icon: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_lucide_react8.ImagePlus, { size: 16 }), run: () => editor.chain().focus().setImage({ src: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80" }).run() },
    { id: "video", category: "Media", title: "Video embed", description: "Placeholder embed block", icon: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_lucide_react8.Video, { size: 16 }), run: () => editor.chain().focus().insertContent("<aside data-type='callout' data-kind='info'><p>Video embed placeholder</p></aside>").run() },
    { id: "file", category: "Media", title: "File attachment", description: "Attachment placeholder", icon: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_lucide_react8.File, { size: 16 }), run: () => editor.chain().focus().insertContent("<aside data-type='callout' data-kind='info'><p>File attachment placeholder</p></aside>").run() },
    { id: "table", category: "Advanced", title: "Table", description: "3 by 3 table", icon: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_lucide_react8.Table2, { size: 16 }), run: () => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run() },
    { id: "date", category: "Advanced", title: "Date", description: "Insert today's date", icon: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_lucide_react8.CalendarDays, { size: 16 }), run: () => editor.chain().focus().insertContent((/* @__PURE__ */ new Date()).toLocaleDateString()).run() },
    { id: "emoji", category: "Advanced", title: "Emoji", description: "Emoji placeholder", icon: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_lucide_react8.Smile, { size: 16 }), run: () => editor.chain().focus().insertContent("\u2728").run() }
  ];
}
function SlashCommandMenu({ editor, customCommands = [] }) {
  const [open, setOpen] = (0, import_react8.useState)(false);
  const [query, setQuery] = (0, import_react8.useState)("");
  const [selected, setSelected] = (0, import_react8.useState)(0);
  const commands2 = (0, import_react8.useMemo)(() => editor ? [...defaultSlashCommands(editor), ...customCommands] : [], [editor, customCommands]);
  const filtered = commands2.filter((item) => `${item.title} ${item.description} ${item.keywords?.join(" ") ?? ""}`.toLowerCase().includes(query.toLowerCase()));
  const grouped = filtered.slice(0, 12).reduce((acc, item) => {
    const category = item.category ?? "Recent";
    acc[category] = [...acc[category] ?? [], item];
    return acc;
  }, {});
  (0, import_react8.useEffect)(() => {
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
  (0, import_react8.useEffect)(() => {
    if (!open || !editor) return;
    const handle = (event) => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_framer_motion2.AnimatePresence, { children: open ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_framer_motion2.motion.div, { className: "nt-slash-menu", initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: 8 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "nt-slash-header", children: "Blocks" }),
    filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "nt-slash-empty", children: "No matching blocks." }) : null,
    Object.entries(grouped).map(([category, items]) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "nt-slash-category", children: category }),
      items.map((item) => {
        const index = filtered.findIndex((filteredItem) => filteredItem.id === item.id);
        return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
          "button",
          {
            type: "button",
            className: index === selected ? "is-selected" : "",
            onMouseDown: (event) => {
              event.preventDefault();
              editor.chain().focus().deleteRange({ from: editor.state.selection.from - query.length - 1, to: editor.state.selection.from }).run();
              item.run(editor);
              setOpen(false);
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { children: item.icon }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("strong", { children: item.title }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("small", { children: item.description })
            ]
          },
          item.id
        );
      })
    ] }, category))
  ] }) : null });
}

// src/package/toolbars/ContextualToolbar.tsx
var import_jsx_runtime16 = require("react/jsx-runtime");
function ContextualToolbar({ editor }) {
  if (!editor || !editor.isActive("image") && !editor.isActive("table") && !editor.isActive("callout")) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "nt-contextual-toolbar", "aria-label": "Contextual controls", children: [
    editor.isActive("image") ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", onClick: () => editor.chain().focus().updateAttributes("image", { width: "50%" }).run(), children: "50%" }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", onClick: () => editor.chain().focus().updateAttributes("image", { align: "center" }).run(), children: "Center" }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", onClick: () => editor.chain().focus().deleteSelection().run(), children: "Remove" })
    ] }) : null,
    editor.isActive("table") ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", onClick: () => editor.chain().focus().addRowAfter().run(), children: "Add row" }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", onClick: () => editor.chain().focus().addColumnAfter().run(), children: "Add column" }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", onClick: () => editor.chain().focus().deleteTable().run(), children: "Delete table" })
    ] }) : null,
    editor.isActive("callout") ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", onClick: () => editor.chain().focus().updateAttributes("callout", { kind: "info" }).run(), children: "Info" }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", onClick: () => editor.chain().focus().updateAttributes("callout", { kind: "warning" }).run(), children: "Warning" })
    ] }) : null
  ] });
}

// src/package/commands/CommandPalette.tsx
var import_react9 = require("react");
var import_lucide_react10 = require("lucide-react");
var import_framer_motion3 = require("framer-motion");

// src/package/commands/commandRegistry.tsx
var import_lucide_react9 = require("lucide-react");
var import_jsx_runtime17 = require("react/jsx-runtime");
function getCommandRegistry(actions) {
  return [
    { id: "focus", category: "Editor", title: "Focus editor", description: "Move focus into the writing canvas", icon: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react9.Search, { size: 16 }), run: (editor) => editor?.commands.focus() },
    { id: "clear", category: "Editor", title: "Clear content", description: "Remove all editor content", icon: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react9.Trash2, { size: 16 }), run: (editor) => editor?.commands.clearContent() },
    { id: "templates", category: "Editor", title: "Open templates", description: "Browse writing, business, and developer templates", icon: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react9.FileText, { size: 16 }), run: () => actions?.openTemplates?.() },
    { id: "save", category: "Editor", title: "Save document", description: "Call the save callback", icon: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react9.Save, { size: 16 }), run: () => actions?.save?.() },
    { id: "bold", category: "Formatting", title: "Bold", description: "Toggle bold text", icon: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react9.Bold, { size: 16 }), run: (editor) => editor?.chain().focus().toggleBold().run() },
    { id: "italic", category: "Formatting", title: "Italic", description: "Toggle italic text", icon: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react9.Italic, { size: 16 }), run: (editor) => editor?.chain().focus().toggleItalic().run() },
    { id: "h1", category: "Formatting", title: "Heading 1", description: "Convert block to heading 1", icon: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react9.Heading1, { size: 16 }), run: (editor) => editor?.chain().focus().toggleHeading({ level: 1 }).run() },
    { id: "h2", category: "Formatting", title: "Heading 2", description: "Convert block to heading 2", icon: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react9.Heading2, { size: 16 }), run: (editor) => editor?.chain().focus().toggleHeading({ level: 2 }).run() },
    { id: "list", category: "Formatting", title: "Bullet list", description: "Toggle unordered list", icon: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react9.List, { size: 16 }), run: (editor) => editor?.chain().focus().toggleBulletList().run() },
    { id: "quote", category: "Formatting", title: "Quote", description: "Toggle blockquote", icon: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react9.Quote, { size: 16 }), run: (editor) => editor?.chain().focus().toggleBlockquote().run() },
    { id: "code", category: "Formatting", title: "Code block", description: "Toggle code block", icon: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react9.Code, { size: 16 }), run: (editor) => editor?.chain().focus().toggleCodeBlock().run() },
    { id: "image", category: "Insert", title: "Image", description: "Insert an image placeholder", icon: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react9.ImagePlus, { size: 16 }), run: (editor) => editor?.chain().focus().setImage({ src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80" }).run() },
    { id: "table", category: "Insert", title: "Table", description: "Insert a 3 by 3 table", icon: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react9.Table2, { size: 16 }), run: (editor) => editor?.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run() },
    { id: "callout", category: "Insert", title: "Callout", description: "Insert a useful callout block", icon: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react9.Quote, { size: 16 }), run: (editor) => editor?.chain().focus().setCallout("info").run() },
    { id: "divider", category: "Insert", title: "Divider", description: "Insert a horizontal divider", icon: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react9.Minus, { size: 16 }), run: (editor) => editor?.chain().focus().setHorizontalRule().run() },
    { id: "link", category: "Insert", title: "Link", description: "Add a link to selected text", icon: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react9.Link2, { size: 16 }), run: (editor) => editor?.chain().focus().setLink({ href: "https://" }).run() },
    { id: "theme", category: "View", title: "Toggle dark mode", description: "Switch the demo theme", icon: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react9.Search, { size: 16 }), run: () => actions?.toggleTheme?.() },
    { id: "copy-html", category: "Export", title: "Copy HTML", description: "Copy rendered HTML", icon: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react9.Download, { size: 16 }), run: (editor) => editor && void copyEditorOutput(editor, "html") },
    { id: "copy-markdown", category: "Export", title: "Copy Markdown", description: "Copy markdown output", icon: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react9.Download, { size: 16 }), run: (editor) => editor && void copyEditorOutput(editor, "markdown") },
    { id: "download-html", category: "Export", title: "Download HTML", description: "Download a .html file", icon: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react9.Download, { size: 16 }), run: (editor) => editor && downloadEditorOutput(editor, "html") },
    { id: "print", category: "Export", title: "Print document", description: "Open browser print dialog", icon: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react9.Download, { size: 16 }), run: () => typeof window !== "undefined" && window.print() },
    { id: "docs", category: "Docs", title: "Open API docs", description: "Read package usage examples", icon: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react9.FileText, { size: 16 }), run: () => actions?.openDocs?.() }
  ];
}

// src/package/commands/CommandPalette.tsx
var import_jsx_runtime18 = require("react/jsx-runtime");
function CommandPalette({ editor, open: controlledOpen, onOpenChange, actions }) {
  const [internalOpen, setInternalOpen] = (0, import_react9.useState)(false);
  const [query, setQuery] = (0, import_react9.useState)("");
  const [selected, setSelected] = (0, import_react9.useState)(0);
  const open = controlledOpen ?? internalOpen;
  const setOpen = (next) => {
    setInternalOpen(next);
    onOpenChange?.(next);
  };
  const commands2 = (0, import_react9.useMemo)(() => getCommandRegistry(actions), [actions]);
  const filtered = commands2.filter((command2) => `${command2.title} ${command2.description} ${command2.category}`.toLowerCase().includes(query.toLowerCase()));
  const grouped = filtered.reduce((acc, command2) => {
    acc[command2.category] = [...acc[command2.category] ?? [], command2];
    return acc;
  }, {});
  (0, import_react9.useEffect)(() => {
    const handle = (event) => {
      const mod = event.metaKey || event.ctrlKey;
      if (mod && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(!open);
      }
      if (!open) return;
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
        filtered[selected].run(editor);
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [editor, filtered, open, selected]);
  (0, import_react9.useEffect)(() => setSelected(0), [query]);
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_framer_motion3.AnimatePresence, { children: open ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_framer_motion3.motion.div, { className: "nt-command-overlay", initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, children: /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_framer_motion3.motion.div, { className: "nt-command-palette", initial: { opacity: 0, y: 18, scale: 0.98 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: 12, scale: 0.98 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "nt-command-search", children: [
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_lucide_react10.Search, { size: 18 }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("input", { autoFocus: true, value: query, onChange: (event) => setQuery(event.target.value), placeholder: "Search commands...", "aria-label": "Search commands" }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("kbd", { children: "\u2318K" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "nt-command-list", children: [
      filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "nt-command-empty", children: "No commands found." }) : null,
      Object.entries(grouped).map(([category, items]) => /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "nt-command-group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "nt-command-category", children: category }),
        items.map((command2) => {
          const flatIndex = filtered.findIndex((item) => item.id === command2.id);
          return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(
            "button",
            {
              type: "button",
              className: flatIndex === selected ? "is-selected" : "",
              onClick: () => {
                command2.run(editor);
                setOpen(false);
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "nt-command-icon", children: command2.icon ?? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_lucide_react10.Command, { size: 16 }) }),
                /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("span", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("strong", { children: command2.title }),
                  /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("small", { children: command2.description })
                ] })
              ]
            },
            command2.id
          );
        })
      ] }, category))
    ] })
  ] }) }) : null });
}

// src/package/controls/ShortcutsDialog.tsx
var import_jsx_runtime19 = require("react/jsx-runtime");
var shortcuts = [
  ["Cmd/Ctrl + B", "Bold"],
  ["Cmd/Ctrl + I", "Italic"],
  ["Cmd/Ctrl + U", "Underline"],
  ["Cmd/Ctrl + K", "Link"],
  ["Cmd/Ctrl + S", "Save"],
  ["Cmd/Ctrl + Alt + 1", "Heading 1"],
  ["Escape", "Close menus"]
];
function ShortcutsDialog() {
  return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("details", { className: "nt-shortcuts", children: [
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("summary", { children: "Shortcuts" }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { children: shortcuts.map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("p", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("kbd", { children: key }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { children: label })
    ] }, key)) })
  ] });
}

// src/package/hooks/useNovaEditor.ts
var import_react10 = require("react");
var import_react11 = require("@tiptap/react");

// src/package/extensions/createEditorExtensions.ts
var import_extension_character_count = __toESM(require("@tiptap/extension-character-count"), 1);
var import_extension_color = __toESM(require("@tiptap/extension-color"), 1);
var import_extension_highlight = __toESM(require("@tiptap/extension-highlight"), 1);
var import_extension_link = __toESM(require("@tiptap/extension-link"), 1);
var import_extension_subscript = __toESM(require("@tiptap/extension-subscript"), 1);
var import_extension_superscript = __toESM(require("@tiptap/extension-superscript"), 1);
var import_extension_table = __toESM(require("@tiptap/extension-table"), 1);
var import_extension_table_cell = __toESM(require("@tiptap/extension-table-cell"), 1);
var import_extension_table_header = __toESM(require("@tiptap/extension-table-header"), 1);
var import_extension_table_row = __toESM(require("@tiptap/extension-table-row"), 1);
var import_extension_task_item = __toESM(require("@tiptap/extension-task-item"), 1);
var import_extension_task_list = __toESM(require("@tiptap/extension-task-list"), 1);
var import_extension_text_align = __toESM(require("@tiptap/extension-text-align"), 1);
var import_extension_text_style = __toESM(require("@tiptap/extension-text-style"), 1);
var import_extension_underline = __toESM(require("@tiptap/extension-underline"), 1);
var import_starter_kit = __toESM(require("@tiptap/starter-kit"), 1);

// node_modules/@tiptap/core/dist/index.js
var import_state = require("@tiptap/pm/state");
var import_view = require("@tiptap/pm/view");
var import_keymap = require("@tiptap/pm/keymap");
var import_model = require("@tiptap/pm/model");
var import_transform = require("@tiptap/pm/transform");
var import_commands = require("@tiptap/pm/commands");
var import_schema_list = require("@tiptap/pm/schema-list");
function createChainableState(config) {
  const { state, transaction } = config;
  let { selection } = transaction;
  let { doc } = transaction;
  let { storedMarks } = transaction;
  return {
    ...state,
    apply: state.apply.bind(state),
    applyTransaction: state.applyTransaction.bind(state),
    plugins: state.plugins,
    schema: state.schema,
    reconfigure: state.reconfigure.bind(state),
    toJSON: state.toJSON.bind(state),
    get storedMarks() {
      return storedMarks;
    },
    get selection() {
      return selection;
    },
    get doc() {
      return doc;
    },
    get tr() {
      selection = transaction.selection;
      doc = transaction.doc;
      storedMarks = transaction.storedMarks;
      return transaction;
    }
  };
}
var CommandManager = class {
  constructor(props) {
    this.editor = props.editor;
    this.rawCommands = this.editor.extensionManager.commands;
    this.customState = props.state;
  }
  get hasCustomState() {
    return !!this.customState;
  }
  get state() {
    return this.customState || this.editor.state;
  }
  get commands() {
    const { rawCommands, editor, state } = this;
    const { view } = editor;
    const { tr } = state;
    const props = this.buildProps(tr);
    return Object.fromEntries(Object.entries(rawCommands).map(([name, command2]) => {
      const method = (...args) => {
        const callback = command2(...args)(props);
        if (!tr.getMeta("preventDispatch") && !this.hasCustomState) {
          view.dispatch(tr);
        }
        return callback;
      };
      return [name, method];
    }));
  }
  get chain() {
    return () => this.createChain();
  }
  get can() {
    return () => this.createCan();
  }
  createChain(startTr, shouldDispatch = true) {
    const { rawCommands, editor, state } = this;
    const { view } = editor;
    const callbacks = [];
    const hasStartTransaction = !!startTr;
    const tr = startTr || state.tr;
    const run = () => {
      if (!hasStartTransaction && shouldDispatch && !tr.getMeta("preventDispatch") && !this.hasCustomState) {
        view.dispatch(tr);
      }
      return callbacks.every((callback) => callback === true);
    };
    const chain = {
      ...Object.fromEntries(Object.entries(rawCommands).map(([name, command2]) => {
        const chainedCommand = (...args) => {
          const props = this.buildProps(tr, shouldDispatch);
          const callback = command2(...args)(props);
          callbacks.push(callback);
          return chain;
        };
        return [name, chainedCommand];
      })),
      run
    };
    return chain;
  }
  createCan(startTr) {
    const { rawCommands, state } = this;
    const dispatch = false;
    const tr = startTr || state.tr;
    const props = this.buildProps(tr, dispatch);
    const formattedCommands = Object.fromEntries(Object.entries(rawCommands).map(([name, command2]) => {
      return [name, (...args) => command2(...args)({ ...props, dispatch: void 0 })];
    }));
    return {
      ...formattedCommands,
      chain: () => this.createChain(tr, dispatch)
    };
  }
  buildProps(tr, shouldDispatch = true) {
    const { rawCommands, editor, state } = this;
    const { view } = editor;
    const props = {
      tr,
      editor,
      view,
      state: createChainableState({
        state,
        transaction: tr
      }),
      dispatch: shouldDispatch ? () => void 0 : void 0,
      chain: () => this.createChain(tr, shouldDispatch),
      can: () => this.createCan(tr),
      get commands() {
        return Object.fromEntries(Object.entries(rawCommands).map(([name, command2]) => {
          return [name, (...args) => command2(...args)(props)];
        }));
      }
    };
    return props;
  }
};
function getExtensionField(extension, field, context) {
  if (extension.config[field] === void 0 && extension.parent) {
    return getExtensionField(extension.parent, field, context);
  }
  if (typeof extension.config[field] === "function") {
    const value = extension.config[field].bind({
      ...context,
      parent: extension.parent ? getExtensionField(extension.parent, field, context) : null
    });
    return value;
  }
  return extension.config[field];
}
function splitExtensions(extensions) {
  const baseExtensions = extensions.filter((extension) => extension.type === "extension");
  const nodeExtensions = extensions.filter((extension) => extension.type === "node");
  const markExtensions = extensions.filter((extension) => extension.type === "mark");
  return {
    baseExtensions,
    nodeExtensions,
    markExtensions
  };
}
function getNodeType(nameOrType, schema) {
  if (typeof nameOrType === "string") {
    if (!schema.nodes[nameOrType]) {
      throw Error(`There is no node type named '${nameOrType}'. Maybe you forgot to add the extension?`);
    }
    return schema.nodes[nameOrType];
  }
  return nameOrType;
}
function mergeAttributes(...objects) {
  return objects.filter((item) => !!item).reduce((items, item) => {
    const mergedAttributes = { ...items };
    Object.entries(item).forEach(([key, value]) => {
      const exists = mergedAttributes[key];
      if (!exists) {
        mergedAttributes[key] = value;
        return;
      }
      if (key === "class") {
        const valueClasses = value ? String(value).split(" ") : [];
        const existingClasses = mergedAttributes[key] ? mergedAttributes[key].split(" ") : [];
        const insertClasses = valueClasses.filter((valueClass) => !existingClasses.includes(valueClass));
        mergedAttributes[key] = [...existingClasses, ...insertClasses].join(" ");
      } else if (key === "style") {
        const newStyles = value ? value.split(";").map((style) => style.trim()).filter(Boolean) : [];
        const existingStyles = mergedAttributes[key] ? mergedAttributes[key].split(";").map((style) => style.trim()).filter(Boolean) : [];
        const styleMap = /* @__PURE__ */ new Map();
        existingStyles.forEach((style) => {
          const [property, val] = style.split(":").map((part) => part.trim());
          styleMap.set(property, val);
        });
        newStyles.forEach((style) => {
          const [property, val] = style.split(":").map((part) => part.trim());
          styleMap.set(property, val);
        });
        mergedAttributes[key] = Array.from(styleMap.entries()).map(([property, val]) => `${property}: ${val}`).join("; ");
      } else {
        mergedAttributes[key] = value;
      }
    });
    return mergedAttributes;
  }, {});
}
function isFunction(value) {
  return typeof value === "function";
}
function callOrReturn(value, context = void 0, ...props) {
  if (isFunction(value)) {
    if (context) {
      return value.bind(context)(...props);
    }
    return value(...props);
  }
  return value;
}
function isRegExp(value) {
  return Object.prototype.toString.call(value) === "[object RegExp]";
}
function getType(value) {
  return Object.prototype.toString.call(value).slice(8, -1);
}
function isPlainObject(value) {
  if (getType(value) !== "Object") {
    return false;
  }
  return value.constructor === Object && Object.getPrototypeOf(value) === Object.prototype;
}
function mergeDeep(target, source) {
  const output = { ...target };
  if (isPlainObject(target) && isPlainObject(source)) {
    Object.keys(source).forEach((key) => {
      if (isPlainObject(source[key]) && isPlainObject(target[key])) {
        output[key] = mergeDeep(target[key], source[key]);
      } else {
        output[key] = source[key];
      }
    });
  }
  return output;
}
var Extension = class _Extension {
  constructor(config = {}) {
    this.type = "extension";
    this.name = "extension";
    this.parent = null;
    this.child = null;
    this.config = {
      name: this.name,
      defaultOptions: {}
    };
    this.config = {
      ...this.config,
      ...config
    };
    this.name = this.config.name;
    if (config.defaultOptions && Object.keys(config.defaultOptions).length > 0) {
      console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${this.name}".`);
    }
    this.options = this.config.defaultOptions;
    if (this.config.addOptions) {
      this.options = callOrReturn(getExtensionField(this, "addOptions", {
        name: this.name
      }));
    }
    this.storage = callOrReturn(getExtensionField(this, "addStorage", {
      name: this.name,
      options: this.options
    })) || {};
  }
  static create(config = {}) {
    return new _Extension(config);
  }
  configure(options = {}) {
    const extension = this.extend({
      ...this.config,
      addOptions: () => {
        return mergeDeep(this.options, options);
      }
    });
    extension.name = this.name;
    extension.parent = this.parent;
    return extension;
  }
  extend(extendedConfig = {}) {
    const extension = new _Extension({ ...this.config, ...extendedConfig });
    extension.parent = this;
    this.child = extension;
    extension.name = extendedConfig.name ? extendedConfig.name : extension.parent.name;
    if (extendedConfig.defaultOptions && Object.keys(extendedConfig.defaultOptions).length > 0) {
      console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${extension.name}".`);
    }
    extension.options = callOrReturn(getExtensionField(extension, "addOptions", {
      name: extension.name
    }));
    extension.storage = callOrReturn(getExtensionField(extension, "addStorage", {
      name: extension.name,
      options: extension.options
    }));
    return extension;
  }
};
function getTextBetween(startNode, range, options) {
  const { from, to } = range;
  const { blockSeparator = "\n\n", textSerializers = {} } = options || {};
  let text = "";
  startNode.nodesBetween(from, to, (node, pos, parent, index) => {
    var _a;
    if (node.isBlock && pos > from) {
      text += blockSeparator;
    }
    const textSerializer = textSerializers === null || textSerializers === void 0 ? void 0 : textSerializers[node.type.name];
    if (textSerializer) {
      if (parent) {
        text += textSerializer({
          node,
          pos,
          parent,
          index,
          range
        });
      }
      return false;
    }
    if (node.isText) {
      text += (_a = node === null || node === void 0 ? void 0 : node.text) === null || _a === void 0 ? void 0 : _a.slice(Math.max(from, pos) - pos, to - pos);
    }
  });
  return text;
}
function getTextSerializersFromSchema(schema) {
  return Object.fromEntries(Object.entries(schema.nodes).filter(([, node]) => node.spec.toText).map(([name, node]) => [name, node.spec.toText]));
}
var ClipboardTextSerializer = Extension.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return {
      blockSeparator: void 0
    };
  },
  addProseMirrorPlugins() {
    return [
      new import_state.Plugin({
        key: new import_state.PluginKey("clipboardTextSerializer"),
        props: {
          clipboardTextSerializer: () => {
            const { editor } = this;
            const { state, schema } = editor;
            const { doc, selection } = state;
            const { ranges } = selection;
            const from = Math.min(...ranges.map((range2) => range2.$from.pos));
            const to = Math.max(...ranges.map((range2) => range2.$to.pos));
            const textSerializers = getTextSerializersFromSchema(schema);
            const range = { from, to };
            return getTextBetween(doc, range, {
              ...this.options.blockSeparator !== void 0 ? { blockSeparator: this.options.blockSeparator } : {},
              textSerializers
            });
          }
        }
      })
    ];
  }
});
var blur = () => ({ editor, view }) => {
  requestAnimationFrame(() => {
    var _a;
    if (!editor.isDestroyed) {
      view.dom.blur();
      (_a = window === null || window === void 0 ? void 0 : window.getSelection()) === null || _a === void 0 ? void 0 : _a.removeAllRanges();
    }
  });
  return true;
};
var clearContent = (emitUpdate = false) => ({ commands: commands2 }) => {
  return commands2.setContent("", emitUpdate);
};
var clearNodes = () => ({ state, tr, dispatch }) => {
  const { selection } = tr;
  const { ranges } = selection;
  if (!dispatch) {
    return true;
  }
  ranges.forEach(({ $from, $to }) => {
    state.doc.nodesBetween($from.pos, $to.pos, (node, pos) => {
      if (node.type.isText) {
        return;
      }
      const { doc, mapping } = tr;
      const $mappedFrom = doc.resolve(mapping.map(pos));
      const $mappedTo = doc.resolve(mapping.map(pos + node.nodeSize));
      const nodeRange = $mappedFrom.blockRange($mappedTo);
      if (!nodeRange) {
        return;
      }
      const targetLiftDepth = (0, import_transform.liftTarget)(nodeRange);
      if (node.type.isTextblock) {
        const { defaultType } = $mappedFrom.parent.contentMatchAt($mappedFrom.index());
        tr.setNodeMarkup(nodeRange.start, defaultType);
      }
      if (targetLiftDepth || targetLiftDepth === 0) {
        tr.lift(nodeRange, targetLiftDepth);
      }
    });
  });
  return true;
};
var command = (fn) => (props) => {
  return fn(props);
};
var createParagraphNear = () => ({ state, dispatch }) => {
  return (0, import_commands.createParagraphNear)(state, dispatch);
};
var cut = (originRange, targetPos) => ({ editor, tr }) => {
  const { state } = editor;
  const contentSlice = state.doc.slice(originRange.from, originRange.to);
  tr.deleteRange(originRange.from, originRange.to);
  const newPos = tr.mapping.map(targetPos);
  tr.insert(newPos, contentSlice.content);
  tr.setSelection(new import_state.TextSelection(tr.doc.resolve(Math.max(newPos - 1, 0))));
  return true;
};
var deleteCurrentNode = () => ({ tr, dispatch }) => {
  const { selection } = tr;
  const currentNode = selection.$anchor.node();
  if (currentNode.content.size > 0) {
    return false;
  }
  const $pos = tr.selection.$anchor;
  for (let depth = $pos.depth; depth > 0; depth -= 1) {
    const node = $pos.node(depth);
    if (node.type === currentNode.type) {
      if (dispatch) {
        const from = $pos.before(depth);
        const to = $pos.after(depth);
        tr.delete(from, to).scrollIntoView();
      }
      return true;
    }
  }
  return false;
};
var deleteNode = (typeOrName) => ({ tr, state, dispatch }) => {
  const type = getNodeType(typeOrName, state.schema);
  const $pos = tr.selection.$anchor;
  for (let depth = $pos.depth; depth > 0; depth -= 1) {
    const node = $pos.node(depth);
    if (node.type === type) {
      if (dispatch) {
        const from = $pos.before(depth);
        const to = $pos.after(depth);
        tr.delete(from, to).scrollIntoView();
      }
      return true;
    }
  }
  return false;
};
var deleteRange = (range) => ({ tr, dispatch }) => {
  const { from, to } = range;
  if (dispatch) {
    tr.delete(from, to);
  }
  return true;
};
var deleteSelection = () => ({ state, dispatch }) => {
  return (0, import_commands.deleteSelection)(state, dispatch);
};
var enter = () => ({ commands: commands2 }) => {
  return commands2.keyboardShortcut("Enter");
};
var exitCode = () => ({ state, dispatch }) => {
  return (0, import_commands.exitCode)(state, dispatch);
};
function objectIncludes(object1, object2, options = { strict: true }) {
  const keys = Object.keys(object2);
  if (!keys.length) {
    return true;
  }
  return keys.every((key) => {
    if (options.strict) {
      return object2[key] === object1[key];
    }
    if (isRegExp(object2[key])) {
      return object2[key].test(object1[key]);
    }
    return object2[key] === object1[key];
  });
}
function findMarkInSet(marks, type, attributes = {}) {
  return marks.find((item) => {
    return item.type === type && objectIncludes(
      // Only check equality for the attributes that are provided
      Object.fromEntries(Object.keys(attributes).map((k) => [k, item.attrs[k]])),
      attributes
    );
  });
}
function isMarkInSet(marks, type, attributes = {}) {
  return !!findMarkInSet(marks, type, attributes);
}
function getMarkRange($pos, type, attributes) {
  var _a;
  if (!$pos || !type) {
    return;
  }
  let start = $pos.parent.childAfter($pos.parentOffset);
  if (!start.node || !start.node.marks.some((mark2) => mark2.type === type)) {
    start = $pos.parent.childBefore($pos.parentOffset);
  }
  if (!start.node || !start.node.marks.some((mark2) => mark2.type === type)) {
    return;
  }
  attributes = attributes || ((_a = start.node.marks[0]) === null || _a === void 0 ? void 0 : _a.attrs);
  const mark = findMarkInSet([...start.node.marks], type, attributes);
  if (!mark) {
    return;
  }
  let startIndex = start.index;
  let startPos = $pos.start() + start.offset;
  let endIndex = startIndex + 1;
  let endPos = startPos + start.node.nodeSize;
  while (startIndex > 0 && isMarkInSet([...$pos.parent.child(startIndex - 1).marks], type, attributes)) {
    startIndex -= 1;
    startPos -= $pos.parent.child(startIndex).nodeSize;
  }
  while (endIndex < $pos.parent.childCount && isMarkInSet([...$pos.parent.child(endIndex).marks], type, attributes)) {
    endPos += $pos.parent.child(endIndex).nodeSize;
    endIndex += 1;
  }
  return {
    from: startPos,
    to: endPos
  };
}
function getMarkType(nameOrType, schema) {
  if (typeof nameOrType === "string") {
    if (!schema.marks[nameOrType]) {
      throw Error(`There is no mark type named '${nameOrType}'. Maybe you forgot to add the extension?`);
    }
    return schema.marks[nameOrType];
  }
  return nameOrType;
}
var extendMarkRange = (typeOrName, attributes = {}) => ({ tr, state, dispatch }) => {
  const type = getMarkType(typeOrName, state.schema);
  const { doc, selection } = tr;
  const { $from, from, to } = selection;
  if (dispatch) {
    const range = getMarkRange($from, type, attributes);
    if (range && range.from <= from && range.to >= to) {
      const newSelection = import_state.TextSelection.create(doc, range.from, range.to);
      tr.setSelection(newSelection);
    }
  }
  return true;
};
var first = (commands2) => (props) => {
  const items = typeof commands2 === "function" ? commands2(props) : commands2;
  for (let i = 0; i < items.length; i += 1) {
    if (items[i](props)) {
      return true;
    }
  }
  return false;
};
function isTextSelection(value) {
  return value instanceof import_state.TextSelection;
}
function minMax(value = 0, min = 0, max = 0) {
  return Math.min(Math.max(value, min), max);
}
function resolveFocusPosition(doc, position = null) {
  if (!position) {
    return null;
  }
  const selectionAtStart = import_state.Selection.atStart(doc);
  const selectionAtEnd = import_state.Selection.atEnd(doc);
  if (position === "start" || position === true) {
    return selectionAtStart;
  }
  if (position === "end") {
    return selectionAtEnd;
  }
  const minPos = selectionAtStart.from;
  const maxPos = selectionAtEnd.to;
  if (position === "all") {
    return import_state.TextSelection.create(doc, minMax(0, minPos, maxPos), minMax(doc.content.size, minPos, maxPos));
  }
  return import_state.TextSelection.create(doc, minMax(position, minPos, maxPos), minMax(position, minPos, maxPos));
}
function isAndroid() {
  return navigator.platform === "Android" || /android/i.test(navigator.userAgent);
}
function isiOS() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function isSafari() {
  return typeof navigator !== "undefined" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : false;
}
var focus = (position = null, options = {}) => ({ editor, view, tr, dispatch }) => {
  options = {
    scrollIntoView: true,
    ...options
  };
  const delayedFocus = () => {
    if (isiOS() || isAndroid()) {
      view.dom.focus();
    }
    requestAnimationFrame(() => {
      if (!editor.isDestroyed) {
        view.focus();
        if (isSafari() && !isiOS() && !isAndroid()) {
          view.dom.focus({ preventScroll: true });
        }
      }
    });
  };
  if (view.hasFocus() && position === null || position === false) {
    return true;
  }
  if (dispatch && position === null && !isTextSelection(editor.state.selection)) {
    delayedFocus();
    return true;
  }
  const selection = resolveFocusPosition(tr.doc, position) || editor.state.selection;
  const isSameSelection = editor.state.selection.eq(selection);
  if (dispatch) {
    if (!isSameSelection) {
      tr.setSelection(selection);
    }
    if (isSameSelection && tr.storedMarks) {
      tr.setStoredMarks(tr.storedMarks);
    }
    delayedFocus();
  }
  return true;
};
var forEach = (items, fn) => (props) => {
  return items.every((item, index) => fn(item, { ...props, index }));
};
var insertContent = (value, options) => ({ tr, commands: commands2 }) => {
  return commands2.insertContentAt({ from: tr.selection.from, to: tr.selection.to }, value, options);
};
var removeWhitespaces = (node) => {
  const children = node.childNodes;
  for (let i = children.length - 1; i >= 0; i -= 1) {
    const child = children[i];
    if (child.nodeType === 3 && child.nodeValue && /^(\n\s\s|\n)$/.test(child.nodeValue)) {
      node.removeChild(child);
    } else if (child.nodeType === 1) {
      removeWhitespaces(child);
    }
  }
  return node;
};
function elementFromString(value) {
  const wrappedValue = `<body>${value}</body>`;
  const html = new window.DOMParser().parseFromString(wrappedValue, "text/html").body;
  return removeWhitespaces(html);
}
function createNodeFromContent(content, schema, options) {
  if (content instanceof import_model.Node || content instanceof import_model.Fragment) {
    return content;
  }
  options = {
    slice: true,
    parseOptions: {},
    ...options
  };
  const isJSONContent = typeof content === "object" && content !== null;
  const isTextContent = typeof content === "string";
  if (isJSONContent) {
    try {
      const isArrayContent = Array.isArray(content) && content.length > 0;
      if (isArrayContent) {
        return import_model.Fragment.fromArray(content.map((item) => schema.nodeFromJSON(item)));
      }
      const node = schema.nodeFromJSON(content);
      if (options.errorOnInvalidContent) {
        node.check();
      }
      return node;
    } catch (error) {
      if (options.errorOnInvalidContent) {
        throw new Error("[tiptap error]: Invalid JSON content", { cause: error });
      }
      console.warn("[tiptap warn]: Invalid content.", "Passed value:", content, "Error:", error);
      return createNodeFromContent("", schema, options);
    }
  }
  if (isTextContent) {
    if (options.errorOnInvalidContent) {
      let hasInvalidContent = false;
      let invalidContent = "";
      const contentCheckSchema = new import_model.Schema({
        topNode: schema.spec.topNode,
        marks: schema.spec.marks,
        // Prosemirror's schemas are executed such that: the last to execute, matches last
        // This means that we can add a catch-all node at the end of the schema to catch any content that we don't know how to handle
        nodes: schema.spec.nodes.append({
          __tiptap__private__unknown__catch__all__node: {
            content: "inline*",
            group: "block",
            parseDOM: [
              {
                tag: "*",
                getAttrs: (e) => {
                  hasInvalidContent = true;
                  invalidContent = typeof e === "string" ? e : e.outerHTML;
                  return null;
                }
              }
            ]
          }
        })
      });
      if (options.slice) {
        import_model.DOMParser.fromSchema(contentCheckSchema).parseSlice(elementFromString(content), options.parseOptions);
      } else {
        import_model.DOMParser.fromSchema(contentCheckSchema).parse(elementFromString(content), options.parseOptions);
      }
      if (options.errorOnInvalidContent && hasInvalidContent) {
        throw new Error("[tiptap error]: Invalid HTML content", { cause: new Error(`Invalid element found: ${invalidContent}`) });
      }
    }
    const parser = import_model.DOMParser.fromSchema(schema);
    if (options.slice) {
      return parser.parseSlice(elementFromString(content), options.parseOptions).content;
    }
    return parser.parse(elementFromString(content), options.parseOptions);
  }
  return createNodeFromContent("", schema, options);
}
function selectionToInsertionEnd(tr, startLen, bias) {
  const last = tr.steps.length - 1;
  if (last < startLen) {
    return;
  }
  const step = tr.steps[last];
  if (!(step instanceof import_transform.ReplaceStep || step instanceof import_transform.ReplaceAroundStep)) {
    return;
  }
  const map = tr.mapping.maps[last];
  let end = 0;
  map.forEach((_from, _to, _newFrom, newTo) => {
    if (end === 0) {
      end = newTo;
    }
  });
  tr.setSelection(import_state.Selection.near(tr.doc.resolve(end), bias));
}
var isFragment = (nodeOrFragment) => {
  return !("type" in nodeOrFragment);
};
var insertContentAt = (position, value, options) => ({ tr, dispatch, editor }) => {
  var _a;
  if (dispatch) {
    options = {
      parseOptions: editor.options.parseOptions,
      updateSelection: true,
      applyInputRules: false,
      applyPasteRules: false,
      ...options
    };
    let content;
    const emitContentError = (error) => {
      editor.emit("contentError", {
        editor,
        error,
        disableCollaboration: () => {
          if (editor.storage.collaboration) {
            editor.storage.collaboration.isDisabled = true;
          }
        }
      });
    };
    const parseOptions = {
      preserveWhitespace: "full",
      ...options.parseOptions
    };
    if (!options.errorOnInvalidContent && !editor.options.enableContentCheck && editor.options.emitContentError) {
      try {
        createNodeFromContent(value, editor.schema, {
          parseOptions,
          errorOnInvalidContent: true
        });
      } catch (e) {
        emitContentError(e);
      }
    }
    try {
      content = createNodeFromContent(value, editor.schema, {
        parseOptions,
        errorOnInvalidContent: (_a = options.errorOnInvalidContent) !== null && _a !== void 0 ? _a : editor.options.enableContentCheck
      });
    } catch (e) {
      emitContentError(e);
      return false;
    }
    let { from, to } = typeof position === "number" ? { from: position, to: position } : { from: position.from, to: position.to };
    let isOnlyTextContent = true;
    let isOnlyBlockContent = true;
    const nodes = isFragment(content) ? content : [content];
    nodes.forEach((node) => {
      node.check();
      isOnlyTextContent = isOnlyTextContent ? node.isText && node.marks.length === 0 : false;
      isOnlyBlockContent = isOnlyBlockContent ? node.isBlock : false;
    });
    if (from === to && isOnlyBlockContent) {
      const { parent } = tr.doc.resolve(from);
      const isEmptyTextBlock = parent.isTextblock && !parent.type.spec.code && !parent.childCount;
      if (isEmptyTextBlock) {
        from -= 1;
        to += 1;
      }
    }
    let newContent;
    if (isOnlyTextContent) {
      if (Array.isArray(value)) {
        newContent = value.map((v) => v.text || "").join("");
      } else if (value instanceof import_model.Fragment) {
        let text = "";
        value.forEach((node) => {
          if (node.text) {
            text += node.text;
          }
        });
        newContent = text;
      } else if (typeof value === "object" && !!value && !!value.text) {
        newContent = value.text;
      } else {
        newContent = value;
      }
      tr.insertText(newContent, from, to);
    } else {
      newContent = content;
      tr.replaceWith(from, to, newContent);
    }
    if (options.updateSelection) {
      selectionToInsertionEnd(tr, tr.steps.length - 1, -1);
    }
    if (options.applyInputRules) {
      tr.setMeta("applyInputRules", { from, text: newContent });
    }
    if (options.applyPasteRules) {
      tr.setMeta("applyPasteRules", { from, text: newContent });
    }
  }
  return true;
};
var joinUp = () => ({ state, dispatch }) => {
  return (0, import_commands.joinUp)(state, dispatch);
};
var joinDown = () => ({ state, dispatch }) => {
  return (0, import_commands.joinDown)(state, dispatch);
};
var joinBackward = () => ({ state, dispatch }) => {
  return (0, import_commands.joinBackward)(state, dispatch);
};
var joinForward = () => ({ state, dispatch }) => {
  return (0, import_commands.joinForward)(state, dispatch);
};
var joinItemBackward = () => ({ state, dispatch, tr }) => {
  try {
    const point = (0, import_transform.joinPoint)(state.doc, state.selection.$from.pos, -1);
    if (point === null || point === void 0) {
      return false;
    }
    tr.join(point, 2);
    if (dispatch) {
      dispatch(tr);
    }
    return true;
  } catch {
    return false;
  }
};
var joinItemForward = () => ({ state, dispatch, tr }) => {
  try {
    const point = (0, import_transform.joinPoint)(state.doc, state.selection.$from.pos, 1);
    if (point === null || point === void 0) {
      return false;
    }
    tr.join(point, 2);
    if (dispatch) {
      dispatch(tr);
    }
    return true;
  } catch {
    return false;
  }
};
var joinTextblockBackward = () => ({ state, dispatch }) => {
  return (0, import_commands.joinTextblockBackward)(state, dispatch);
};
var joinTextblockForward = () => ({ state, dispatch }) => {
  return (0, import_commands.joinTextblockForward)(state, dispatch);
};
function isMacOS() {
  return typeof navigator !== "undefined" ? /Mac/.test(navigator.platform) : false;
}
function normalizeKeyName(name) {
  const parts = name.split(/-(?!$)/);
  let result = parts[parts.length - 1];
  if (result === "Space") {
    result = " ";
  }
  let alt;
  let ctrl;
  let shift;
  let meta;
  for (let i = 0; i < parts.length - 1; i += 1) {
    const mod = parts[i];
    if (/^(cmd|meta|m)$/i.test(mod)) {
      meta = true;
    } else if (/^a(lt)?$/i.test(mod)) {
      alt = true;
    } else if (/^(c|ctrl|control)$/i.test(mod)) {
      ctrl = true;
    } else if (/^s(hift)?$/i.test(mod)) {
      shift = true;
    } else if (/^mod$/i.test(mod)) {
      if (isiOS() || isMacOS()) {
        meta = true;
      } else {
        ctrl = true;
      }
    } else {
      throw new Error(`Unrecognized modifier name: ${mod}`);
    }
  }
  if (alt) {
    result = `Alt-${result}`;
  }
  if (ctrl) {
    result = `Ctrl-${result}`;
  }
  if (meta) {
    result = `Meta-${result}`;
  }
  if (shift) {
    result = `Shift-${result}`;
  }
  return result;
}
var keyboardShortcut = (name) => ({ editor, view, tr, dispatch }) => {
  const keys = normalizeKeyName(name).split(/-(?!$)/);
  const key = keys.find((item) => !["Alt", "Ctrl", "Meta", "Shift"].includes(item));
  const event = new KeyboardEvent("keydown", {
    key: key === "Space" ? " " : key,
    altKey: keys.includes("Alt"),
    ctrlKey: keys.includes("Ctrl"),
    metaKey: keys.includes("Meta"),
    shiftKey: keys.includes("Shift"),
    bubbles: true,
    cancelable: true
  });
  const capturedTransaction = editor.captureTransaction(() => {
    view.someProp("handleKeyDown", (f) => f(view, event));
  });
  capturedTransaction === null || capturedTransaction === void 0 ? void 0 : capturedTransaction.steps.forEach((step) => {
    const newStep = step.map(tr.mapping);
    if (newStep && dispatch) {
      tr.maybeStep(newStep);
    }
  });
  return true;
};
function isNodeActive(state, typeOrName, attributes = {}) {
  const { from, to, empty } = state.selection;
  const type = typeOrName ? getNodeType(typeOrName, state.schema) : null;
  const nodeRanges = [];
  state.doc.nodesBetween(from, to, (node, pos) => {
    if (node.isText) {
      return;
    }
    const relativeFrom = Math.max(from, pos);
    const relativeTo = Math.min(to, pos + node.nodeSize);
    nodeRanges.push({
      node,
      from: relativeFrom,
      to: relativeTo
    });
  });
  const selectionRange = to - from;
  const matchedNodeRanges = nodeRanges.filter((nodeRange) => {
    if (!type) {
      return true;
    }
    return type.name === nodeRange.node.type.name;
  }).filter((nodeRange) => objectIncludes(nodeRange.node.attrs, attributes, { strict: false }));
  if (empty) {
    return !!matchedNodeRanges.length;
  }
  const range = matchedNodeRanges.reduce((sum, nodeRange) => sum + nodeRange.to - nodeRange.from, 0);
  return range >= selectionRange;
}
var lift = (typeOrName, attributes = {}) => ({ state, dispatch }) => {
  const type = getNodeType(typeOrName, state.schema);
  const isActive = isNodeActive(state, type, attributes);
  if (!isActive) {
    return false;
  }
  return (0, import_commands.lift)(state, dispatch);
};
var liftEmptyBlock = () => ({ state, dispatch }) => {
  return (0, import_commands.liftEmptyBlock)(state, dispatch);
};
var liftListItem = (typeOrName) => ({ state, dispatch }) => {
  const type = getNodeType(typeOrName, state.schema);
  return (0, import_schema_list.liftListItem)(type)(state, dispatch);
};
var newlineInCode = () => ({ state, dispatch }) => {
  return (0, import_commands.newlineInCode)(state, dispatch);
};
function getSchemaTypeNameByName(name, schema) {
  if (schema.nodes[name]) {
    return "node";
  }
  if (schema.marks[name]) {
    return "mark";
  }
  return null;
}
function deleteProps(obj, propOrProps) {
  const props = typeof propOrProps === "string" ? [propOrProps] : propOrProps;
  return Object.keys(obj).reduce((newObj, prop) => {
    if (!props.includes(prop)) {
      newObj[prop] = obj[prop];
    }
    return newObj;
  }, {});
}
var resetAttributes = (typeOrName, attributes) => ({ tr, state, dispatch }) => {
  let nodeType = null;
  let markType = null;
  const schemaType = getSchemaTypeNameByName(typeof typeOrName === "string" ? typeOrName : typeOrName.name, state.schema);
  if (!schemaType) {
    return false;
  }
  if (schemaType === "node") {
    nodeType = getNodeType(typeOrName, state.schema);
  }
  if (schemaType === "mark") {
    markType = getMarkType(typeOrName, state.schema);
  }
  if (dispatch) {
    tr.selection.ranges.forEach((range) => {
      state.doc.nodesBetween(range.$from.pos, range.$to.pos, (node, pos) => {
        if (nodeType && nodeType === node.type) {
          tr.setNodeMarkup(pos, void 0, deleteProps(node.attrs, attributes));
        }
        if (markType && node.marks.length) {
          node.marks.forEach((mark) => {
            if (markType === mark.type) {
              tr.addMark(pos, pos + node.nodeSize, markType.create(deleteProps(mark.attrs, attributes)));
            }
          });
        }
      });
    });
  }
  return true;
};
var scrollIntoView = () => ({ tr, dispatch }) => {
  if (dispatch) {
    tr.scrollIntoView();
  }
  return true;
};
var selectAll = () => ({ tr, dispatch }) => {
  if (dispatch) {
    const selection = new import_state.AllSelection(tr.doc);
    tr.setSelection(selection);
  }
  return true;
};
var selectNodeBackward = () => ({ state, dispatch }) => {
  return (0, import_commands.selectNodeBackward)(state, dispatch);
};
var selectNodeForward = () => ({ state, dispatch }) => {
  return (0, import_commands.selectNodeForward)(state, dispatch);
};
var selectParentNode = () => ({ state, dispatch }) => {
  return (0, import_commands.selectParentNode)(state, dispatch);
};
var selectTextblockEnd = () => ({ state, dispatch }) => {
  return (0, import_commands.selectTextblockEnd)(state, dispatch);
};
var selectTextblockStart = () => ({ state, dispatch }) => {
  return (0, import_commands.selectTextblockStart)(state, dispatch);
};
function createDocument(content, schema, parseOptions = {}, options = {}) {
  return createNodeFromContent(content, schema, {
    slice: false,
    parseOptions,
    errorOnInvalidContent: options.errorOnInvalidContent
  });
}
var setContent = (content, emitUpdate = false, parseOptions = {}, options = {}) => ({ editor, tr, dispatch, commands: commands2 }) => {
  var _a, _b;
  const { doc } = tr;
  if (parseOptions.preserveWhitespace !== "full") {
    const document2 = createDocument(content, editor.schema, parseOptions, {
      errorOnInvalidContent: (_a = options.errorOnInvalidContent) !== null && _a !== void 0 ? _a : editor.options.enableContentCheck
    });
    if (dispatch) {
      tr.replaceWith(0, doc.content.size, document2).setMeta("preventUpdate", !emitUpdate);
    }
    return true;
  }
  if (dispatch) {
    tr.setMeta("preventUpdate", !emitUpdate);
  }
  return commands2.insertContentAt({ from: 0, to: doc.content.size }, content, {
    parseOptions,
    errorOnInvalidContent: (_b = options.errorOnInvalidContent) !== null && _b !== void 0 ? _b : editor.options.enableContentCheck
  });
};
function getMarkAttributes(state, typeOrName) {
  const type = getMarkType(typeOrName, state.schema);
  const { from, to, empty } = state.selection;
  const marks = [];
  if (empty) {
    if (state.storedMarks) {
      marks.push(...state.storedMarks);
    }
    marks.push(...state.selection.$head.marks());
  } else {
    state.doc.nodesBetween(from, to, (node) => {
      marks.push(...node.marks);
    });
  }
  const mark = marks.find((markItem) => markItem.type.name === type.name);
  if (!mark) {
    return {};
  }
  return { ...mark.attrs };
}
function defaultBlockAt(match) {
  for (let i = 0; i < match.edgeCount; i += 1) {
    const { type } = match.edge(i);
    if (type.isTextblock && !type.hasRequiredAttrs()) {
      return type;
    }
  }
  return null;
}
function findParentNodeClosestToPos($pos, predicate) {
  for (let i = $pos.depth; i > 0; i -= 1) {
    const node = $pos.node(i);
    if (predicate(node)) {
      return {
        pos: i > 0 ? $pos.before(i) : 0,
        start: $pos.start(i),
        depth: i,
        node
      };
    }
  }
}
function findParentNode(predicate) {
  return (selection) => findParentNodeClosestToPos(selection.$from, predicate);
}
function getSplittedAttributes(extensionAttributes, typeName, attributes) {
  return Object.fromEntries(Object.entries(attributes).filter(([name]) => {
    const extensionAttribute = extensionAttributes.find((item) => {
      return item.type === typeName && item.name === name;
    });
    if (!extensionAttribute) {
      return false;
    }
    return extensionAttribute.attribute.keepOnSplit;
  }));
}
function isMarkActive(state, typeOrName, attributes = {}) {
  const { empty, ranges } = state.selection;
  const type = typeOrName ? getMarkType(typeOrName, state.schema) : null;
  if (empty) {
    return !!(state.storedMarks || state.selection.$from.marks()).filter((mark) => {
      if (!type) {
        return true;
      }
      return type.name === mark.type.name;
    }).find((mark) => objectIncludes(mark.attrs, attributes, { strict: false }));
  }
  let selectionRange = 0;
  const markRanges = [];
  ranges.forEach(({ $from, $to }) => {
    const from = $from.pos;
    const to = $to.pos;
    state.doc.nodesBetween(from, to, (node, pos) => {
      if (!node.isText && !node.marks.length) {
        return;
      }
      const relativeFrom = Math.max(from, pos);
      const relativeTo = Math.min(to, pos + node.nodeSize);
      const range2 = relativeTo - relativeFrom;
      selectionRange += range2;
      markRanges.push(...node.marks.map((mark) => ({
        mark,
        from: relativeFrom,
        to: relativeTo
      })));
    });
  });
  if (selectionRange === 0) {
    return false;
  }
  const matchedRange = markRanges.filter((markRange) => {
    if (!type) {
      return true;
    }
    return type.name === markRange.mark.type.name;
  }).filter((markRange) => objectIncludes(markRange.mark.attrs, attributes, { strict: false })).reduce((sum, markRange) => sum + markRange.to - markRange.from, 0);
  const excludedRange = markRanges.filter((markRange) => {
    if (!type) {
      return true;
    }
    return markRange.mark.type !== type && markRange.mark.type.excludes(type);
  }).reduce((sum, markRange) => sum + markRange.to - markRange.from, 0);
  const range = matchedRange > 0 ? matchedRange + excludedRange : matchedRange;
  return range >= selectionRange;
}
function isList(name, extensions) {
  const { nodeExtensions } = splitExtensions(extensions);
  const extension = nodeExtensions.find((item) => item.name === name);
  if (!extension) {
    return false;
  }
  const context = {
    name: extension.name,
    options: extension.options,
    storage: extension.storage
  };
  const group = callOrReturn(getExtensionField(extension, "group", context));
  if (typeof group !== "string") {
    return false;
  }
  return group.split(" ").includes("list");
}
function isNodeEmpty(node, { checkChildren = true, ignoreWhitespace = false } = {}) {
  var _a;
  if (ignoreWhitespace) {
    if (node.type.name === "hardBreak") {
      return true;
    }
    if (node.isText) {
      return /^\s*$/m.test((_a = node.text) !== null && _a !== void 0 ? _a : "");
    }
  }
  if (node.isText) {
    return !node.text;
  }
  if (node.isAtom || node.isLeaf) {
    return false;
  }
  if (node.content.childCount === 0) {
    return true;
  }
  if (checkChildren) {
    let isContentEmpty = true;
    node.content.forEach((childNode) => {
      if (isContentEmpty === false) {
        return;
      }
      if (!isNodeEmpty(childNode, { ignoreWhitespace, checkChildren })) {
        isContentEmpty = false;
      }
    });
    return isContentEmpty;
  }
  return false;
}
function canSetMark(state, tr, newMarkType) {
  var _a;
  const { selection } = tr;
  let cursor = null;
  if (isTextSelection(selection)) {
    cursor = selection.$cursor;
  }
  if (cursor) {
    const currentMarks = (_a = state.storedMarks) !== null && _a !== void 0 ? _a : cursor.marks();
    return !!newMarkType.isInSet(currentMarks) || !currentMarks.some((mark) => mark.type.excludes(newMarkType));
  }
  const { ranges } = selection;
  return ranges.some(({ $from, $to }) => {
    let someNodeSupportsMark = $from.depth === 0 ? state.doc.inlineContent && state.doc.type.allowsMarkType(newMarkType) : false;
    state.doc.nodesBetween($from.pos, $to.pos, (node, _pos, parent) => {
      if (someNodeSupportsMark) {
        return false;
      }
      if (node.isInline) {
        const parentAllowsMarkType = !parent || parent.type.allowsMarkType(newMarkType);
        const currentMarksAllowMarkType = !!newMarkType.isInSet(node.marks) || !node.marks.some((otherMark) => otherMark.type.excludes(newMarkType));
        someNodeSupportsMark = parentAllowsMarkType && currentMarksAllowMarkType;
      }
      return !someNodeSupportsMark;
    });
    return someNodeSupportsMark;
  });
}
var setMark = (typeOrName, attributes = {}) => ({ tr, state, dispatch }) => {
  const { selection } = tr;
  const { empty, ranges } = selection;
  const type = getMarkType(typeOrName, state.schema);
  if (dispatch) {
    if (empty) {
      const oldAttributes = getMarkAttributes(state, type);
      tr.addStoredMark(type.create({
        ...oldAttributes,
        ...attributes
      }));
    } else {
      ranges.forEach((range) => {
        const from = range.$from.pos;
        const to = range.$to.pos;
        state.doc.nodesBetween(from, to, (node, pos) => {
          const trimmedFrom = Math.max(pos, from);
          const trimmedTo = Math.min(pos + node.nodeSize, to);
          const someHasMark = node.marks.find((mark) => mark.type === type);
          if (someHasMark) {
            node.marks.forEach((mark) => {
              if (type === mark.type) {
                tr.addMark(trimmedFrom, trimmedTo, type.create({
                  ...mark.attrs,
                  ...attributes
                }));
              }
            });
          } else {
            tr.addMark(trimmedFrom, trimmedTo, type.create(attributes));
          }
        });
      });
    }
  }
  return canSetMark(state, tr, type);
};
var setMeta = (key, value) => ({ tr }) => {
  tr.setMeta(key, value);
  return true;
};
var setNode = (typeOrName, attributes = {}) => ({ state, dispatch, chain }) => {
  const type = getNodeType(typeOrName, state.schema);
  let attributesToCopy;
  if (state.selection.$anchor.sameParent(state.selection.$head)) {
    attributesToCopy = state.selection.$anchor.parent.attrs;
  }
  if (!type.isTextblock) {
    console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.');
    return false;
  }
  return chain().command(({ commands: commands2 }) => {
    const canSetBlock = (0, import_commands.setBlockType)(type, { ...attributesToCopy, ...attributes })(state);
    if (canSetBlock) {
      return true;
    }
    return commands2.clearNodes();
  }).command(({ state: updatedState }) => {
    return (0, import_commands.setBlockType)(type, { ...attributesToCopy, ...attributes })(updatedState, dispatch);
  }).run();
};
var setNodeSelection = (position) => ({ tr, dispatch }) => {
  if (dispatch) {
    const { doc } = tr;
    const from = minMax(position, 0, doc.content.size);
    const selection = import_state.NodeSelection.create(doc, from);
    tr.setSelection(selection);
  }
  return true;
};
var setTextSelection = (position) => ({ tr, dispatch }) => {
  if (dispatch) {
    const { doc } = tr;
    const { from, to } = typeof position === "number" ? { from: position, to: position } : position;
    const minPos = import_state.TextSelection.atStart(doc).from;
    const maxPos = import_state.TextSelection.atEnd(doc).to;
    const resolvedFrom = minMax(from, minPos, maxPos);
    const resolvedEnd = minMax(to, minPos, maxPos);
    const selection = import_state.TextSelection.create(doc, resolvedFrom, resolvedEnd);
    tr.setSelection(selection);
  }
  return true;
};
var sinkListItem = (typeOrName) => ({ state, dispatch }) => {
  const type = getNodeType(typeOrName, state.schema);
  return (0, import_schema_list.sinkListItem)(type)(state, dispatch);
};
function ensureMarks(state, splittableMarks) {
  const marks = state.storedMarks || state.selection.$to.parentOffset && state.selection.$from.marks();
  if (marks) {
    const filteredMarks = marks.filter((mark) => splittableMarks === null || splittableMarks === void 0 ? void 0 : splittableMarks.includes(mark.type.name));
    state.tr.ensureMarks(filteredMarks);
  }
}
var splitBlock = ({ keepMarks = true } = {}) => ({ tr, state, dispatch, editor }) => {
  const { selection, doc } = tr;
  const { $from, $to } = selection;
  const extensionAttributes = editor.extensionManager.attributes;
  const newAttributes = getSplittedAttributes(extensionAttributes, $from.node().type.name, $from.node().attrs);
  if (selection instanceof import_state.NodeSelection && selection.node.isBlock) {
    if (!$from.parentOffset || !(0, import_transform.canSplit)(doc, $from.pos)) {
      return false;
    }
    if (dispatch) {
      if (keepMarks) {
        ensureMarks(state, editor.extensionManager.splittableMarks);
      }
      tr.split($from.pos).scrollIntoView();
    }
    return true;
  }
  if (!$from.parent.isBlock) {
    return false;
  }
  const atEnd = $to.parentOffset === $to.parent.content.size;
  const deflt = $from.depth === 0 ? void 0 : defaultBlockAt($from.node(-1).contentMatchAt($from.indexAfter(-1)));
  let types = atEnd && deflt ? [
    {
      type: deflt,
      attrs: newAttributes
    }
  ] : void 0;
  let can = (0, import_transform.canSplit)(tr.doc, tr.mapping.map($from.pos), 1, types);
  if (!types && !can && (0, import_transform.canSplit)(tr.doc, tr.mapping.map($from.pos), 1, deflt ? [{ type: deflt }] : void 0)) {
    can = true;
    types = deflt ? [
      {
        type: deflt,
        attrs: newAttributes
      }
    ] : void 0;
  }
  if (dispatch) {
    if (can) {
      if (selection instanceof import_state.TextSelection) {
        tr.deleteSelection();
      }
      tr.split(tr.mapping.map($from.pos), 1, types);
      if (deflt && !atEnd && !$from.parentOffset && $from.parent.type !== deflt) {
        const first2 = tr.mapping.map($from.before());
        const $first = tr.doc.resolve(first2);
        if ($from.node(-1).canReplaceWith($first.index(), $first.index() + 1, deflt)) {
          tr.setNodeMarkup(tr.mapping.map($from.before()), deflt);
        }
      }
    }
    if (keepMarks) {
      ensureMarks(state, editor.extensionManager.splittableMarks);
    }
    tr.scrollIntoView();
  }
  return can;
};
var splitListItem = (typeOrName, overrideAttrs = {}) => ({ tr, state, dispatch, editor }) => {
  var _a;
  const type = getNodeType(typeOrName, state.schema);
  const { $from, $to } = state.selection;
  const node = state.selection.node;
  if (node && node.isBlock || $from.depth < 2 || !$from.sameParent($to)) {
    return false;
  }
  const grandParent = $from.node(-1);
  if (grandParent.type !== type) {
    return false;
  }
  const extensionAttributes = editor.extensionManager.attributes;
  if ($from.parent.content.size === 0 && $from.node(-1).childCount === $from.indexAfter(-1)) {
    if ($from.depth === 2 || $from.node(-3).type !== type || $from.index(-2) !== $from.node(-2).childCount - 1) {
      return false;
    }
    if (dispatch) {
      let wrap = import_model.Fragment.empty;
      const depthBefore = $from.index(-1) ? 1 : $from.index(-2) ? 2 : 3;
      for (let d = $from.depth - depthBefore; d >= $from.depth - 3; d -= 1) {
        wrap = import_model.Fragment.from($from.node(d).copy(wrap));
      }
      const depthAfter = $from.indexAfter(-1) < $from.node(-2).childCount ? 1 : $from.indexAfter(-2) < $from.node(-3).childCount ? 2 : 3;
      const newNextTypeAttributes2 = {
        ...getSplittedAttributes(extensionAttributes, $from.node().type.name, $from.node().attrs),
        ...overrideAttrs
      };
      const nextType2 = ((_a = type.contentMatch.defaultType) === null || _a === void 0 ? void 0 : _a.createAndFill(newNextTypeAttributes2)) || void 0;
      wrap = wrap.append(import_model.Fragment.from(type.createAndFill(null, nextType2) || void 0));
      const start = $from.before($from.depth - (depthBefore - 1));
      tr.replace(start, $from.after(-depthAfter), new import_model.Slice(wrap, 4 - depthBefore, 0));
      let sel = -1;
      tr.doc.nodesBetween(start, tr.doc.content.size, (n, pos) => {
        if (sel > -1) {
          return false;
        }
        if (n.isTextblock && n.content.size === 0) {
          sel = pos + 1;
        }
      });
      if (sel > -1) {
        tr.setSelection(import_state.TextSelection.near(tr.doc.resolve(sel)));
      }
      tr.scrollIntoView();
    }
    return true;
  }
  const nextType = $to.pos === $from.end() ? grandParent.contentMatchAt(0).defaultType : null;
  const newTypeAttributes = {
    ...getSplittedAttributes(extensionAttributes, grandParent.type.name, grandParent.attrs),
    ...overrideAttrs
  };
  const newNextTypeAttributes = {
    ...getSplittedAttributes(extensionAttributes, $from.node().type.name, $from.node().attrs),
    ...overrideAttrs
  };
  tr.delete($from.pos, $to.pos);
  const types = nextType ? [
    { type, attrs: newTypeAttributes },
    { type: nextType, attrs: newNextTypeAttributes }
  ] : [{ type, attrs: newTypeAttributes }];
  if (!(0, import_transform.canSplit)(tr.doc, $from.pos, 2)) {
    return false;
  }
  if (dispatch) {
    const { selection, storedMarks } = state;
    const { splittableMarks } = editor.extensionManager;
    const marks = storedMarks || selection.$to.parentOffset && selection.$from.marks();
    tr.split($from.pos, 2, types).scrollIntoView();
    if (!marks || !dispatch) {
      return true;
    }
    const filteredMarks = marks.filter((mark) => splittableMarks.includes(mark.type.name));
    tr.ensureMarks(filteredMarks);
  }
  return true;
};
var joinListBackwards = (tr, listType) => {
  const list = findParentNode((node) => node.type === listType)(tr.selection);
  if (!list) {
    return true;
  }
  const before = tr.doc.resolve(Math.max(0, list.pos - 1)).before(list.depth);
  if (before === void 0) {
    return true;
  }
  const nodeBefore = tr.doc.nodeAt(before);
  const canJoinBackwards = list.node.type === (nodeBefore === null || nodeBefore === void 0 ? void 0 : nodeBefore.type) && (0, import_transform.canJoin)(tr.doc, list.pos);
  if (!canJoinBackwards) {
    return true;
  }
  tr.join(list.pos);
  return true;
};
var joinListForwards = (tr, listType) => {
  const list = findParentNode((node) => node.type === listType)(tr.selection);
  if (!list) {
    return true;
  }
  const after = tr.doc.resolve(list.start).after(list.depth);
  if (after === void 0) {
    return true;
  }
  const nodeAfter = tr.doc.nodeAt(after);
  const canJoinForwards = list.node.type === (nodeAfter === null || nodeAfter === void 0 ? void 0 : nodeAfter.type) && (0, import_transform.canJoin)(tr.doc, after);
  if (!canJoinForwards) {
    return true;
  }
  tr.join(after);
  return true;
};
var toggleList = (listTypeOrName, itemTypeOrName, keepMarks, attributes = {}) => ({ editor, tr, state, dispatch, chain, commands: commands2, can }) => {
  const { extensions, splittableMarks } = editor.extensionManager;
  const listType = getNodeType(listTypeOrName, state.schema);
  const itemType = getNodeType(itemTypeOrName, state.schema);
  const { selection, storedMarks } = state;
  const { $from, $to } = selection;
  const range = $from.blockRange($to);
  const marks = storedMarks || selection.$to.parentOffset && selection.$from.marks();
  if (!range) {
    return false;
  }
  const parentList = findParentNode((node) => isList(node.type.name, extensions))(selection);
  if (range.depth >= 1 && parentList && range.depth - parentList.depth <= 1) {
    if (parentList.node.type === listType) {
      return commands2.liftListItem(itemType);
    }
    if (isList(parentList.node.type.name, extensions) && listType.validContent(parentList.node.content) && dispatch) {
      return chain().command(() => {
        tr.setNodeMarkup(parentList.pos, listType);
        return true;
      }).command(() => joinListBackwards(tr, listType)).command(() => joinListForwards(tr, listType)).run();
    }
  }
  if (!keepMarks || !marks || !dispatch) {
    return chain().command(() => {
      const canWrapInList = can().wrapInList(listType, attributes);
      if (canWrapInList) {
        return true;
      }
      return commands2.clearNodes();
    }).wrapInList(listType, attributes).command(() => joinListBackwards(tr, listType)).command(() => joinListForwards(tr, listType)).run();
  }
  return chain().command(() => {
    const canWrapInList = can().wrapInList(listType, attributes);
    const filteredMarks = marks.filter((mark) => splittableMarks.includes(mark.type.name));
    tr.ensureMarks(filteredMarks);
    if (canWrapInList) {
      return true;
    }
    return commands2.clearNodes();
  }).wrapInList(listType, attributes).command(() => joinListBackwards(tr, listType)).command(() => joinListForwards(tr, listType)).run();
};
var toggleMark = (typeOrName, attributes = {}, options = {}) => ({ state, commands: commands2 }) => {
  const { extendEmptyMarkRange = false } = options;
  const type = getMarkType(typeOrName, state.schema);
  const isActive = isMarkActive(state, type, attributes);
  if (isActive) {
    return commands2.unsetMark(type, { extendEmptyMarkRange });
  }
  return commands2.setMark(type, attributes);
};
var toggleNode = (typeOrName, toggleTypeOrName, attributes = {}) => ({ state, commands: commands2 }) => {
  const type = getNodeType(typeOrName, state.schema);
  const toggleType = getNodeType(toggleTypeOrName, state.schema);
  const isActive = isNodeActive(state, type, attributes);
  let attributesToCopy;
  if (state.selection.$anchor.sameParent(state.selection.$head)) {
    attributesToCopy = state.selection.$anchor.parent.attrs;
  }
  if (isActive) {
    return commands2.setNode(toggleType, attributesToCopy);
  }
  return commands2.setNode(type, { ...attributesToCopy, ...attributes });
};
var toggleWrap = (typeOrName, attributes = {}) => ({ state, commands: commands2 }) => {
  const type = getNodeType(typeOrName, state.schema);
  const isActive = isNodeActive(state, type, attributes);
  if (isActive) {
    return commands2.lift(type);
  }
  return commands2.wrapIn(type, attributes);
};
var undoInputRule = () => ({ state, dispatch }) => {
  const plugins = state.plugins;
  for (let i = 0; i < plugins.length; i += 1) {
    const plugin = plugins[i];
    let undoable;
    if (plugin.spec.isInputRules && (undoable = plugin.getState(state))) {
      if (dispatch) {
        const tr = state.tr;
        const toUndo = undoable.transform;
        for (let j = toUndo.steps.length - 1; j >= 0; j -= 1) {
          tr.step(toUndo.steps[j].invert(toUndo.docs[j]));
        }
        if (undoable.text) {
          const marks = tr.doc.resolve(undoable.from).marks();
          tr.replaceWith(undoable.from, undoable.to, state.schema.text(undoable.text, marks));
        } else {
          tr.delete(undoable.from, undoable.to);
        }
      }
      return true;
    }
  }
  return false;
};
var unsetAllMarks = () => ({ tr, dispatch }) => {
  const { selection } = tr;
  const { empty, ranges } = selection;
  if (empty) {
    return true;
  }
  if (dispatch) {
    ranges.forEach((range) => {
      tr.removeMark(range.$from.pos, range.$to.pos);
    });
  }
  return true;
};
var unsetMark = (typeOrName, options = {}) => ({ tr, state, dispatch }) => {
  var _a;
  const { extendEmptyMarkRange = false } = options;
  const { selection } = tr;
  const type = getMarkType(typeOrName, state.schema);
  const { $from, empty, ranges } = selection;
  if (!dispatch) {
    return true;
  }
  if (empty && extendEmptyMarkRange) {
    let { from, to } = selection;
    const attrs = (_a = $from.marks().find((mark) => mark.type === type)) === null || _a === void 0 ? void 0 : _a.attrs;
    const range = getMarkRange($from, type, attrs);
    if (range) {
      from = range.from;
      to = range.to;
    }
    tr.removeMark(from, to, type);
  } else {
    ranges.forEach((range) => {
      tr.removeMark(range.$from.pos, range.$to.pos, type);
    });
  }
  tr.removeStoredMark(type);
  return true;
};
var updateAttributes = (typeOrName, attributes = {}) => ({ tr, state, dispatch }) => {
  let nodeType = null;
  let markType = null;
  const schemaType = getSchemaTypeNameByName(typeof typeOrName === "string" ? typeOrName : typeOrName.name, state.schema);
  if (!schemaType) {
    return false;
  }
  if (schemaType === "node") {
    nodeType = getNodeType(typeOrName, state.schema);
  }
  if (schemaType === "mark") {
    markType = getMarkType(typeOrName, state.schema);
  }
  if (dispatch) {
    tr.selection.ranges.forEach((range) => {
      const from = range.$from.pos;
      const to = range.$to.pos;
      let lastPos;
      let lastNode;
      let trimmedFrom;
      let trimmedTo;
      if (tr.selection.empty) {
        state.doc.nodesBetween(from, to, (node, pos) => {
          if (nodeType && nodeType === node.type) {
            trimmedFrom = Math.max(pos, from);
            trimmedTo = Math.min(pos + node.nodeSize, to);
            lastPos = pos;
            lastNode = node;
          }
        });
      } else {
        state.doc.nodesBetween(from, to, (node, pos) => {
          if (pos < from && nodeType && nodeType === node.type) {
            trimmedFrom = Math.max(pos, from);
            trimmedTo = Math.min(pos + node.nodeSize, to);
            lastPos = pos;
            lastNode = node;
          }
          if (pos >= from && pos <= to) {
            if (nodeType && nodeType === node.type) {
              tr.setNodeMarkup(pos, void 0, {
                ...node.attrs,
                ...attributes
              });
            }
            if (markType && node.marks.length) {
              node.marks.forEach((mark) => {
                if (markType === mark.type) {
                  const trimmedFrom2 = Math.max(pos, from);
                  const trimmedTo2 = Math.min(pos + node.nodeSize, to);
                  tr.addMark(trimmedFrom2, trimmedTo2, markType.create({
                    ...mark.attrs,
                    ...attributes
                  }));
                }
              });
            }
          }
        });
      }
      if (lastNode) {
        if (lastPos !== void 0) {
          tr.setNodeMarkup(lastPos, void 0, {
            ...lastNode.attrs,
            ...attributes
          });
        }
        if (markType && lastNode.marks.length) {
          lastNode.marks.forEach((mark) => {
            if (markType === mark.type) {
              tr.addMark(trimmedFrom, trimmedTo, markType.create({
                ...mark.attrs,
                ...attributes
              }));
            }
          });
        }
      }
    });
  }
  return true;
};
var wrapIn = (typeOrName, attributes = {}) => ({ state, dispatch }) => {
  const type = getNodeType(typeOrName, state.schema);
  return (0, import_commands.wrapIn)(type, attributes)(state, dispatch);
};
var wrapInList = (typeOrName, attributes = {}) => ({ state, dispatch }) => {
  const type = getNodeType(typeOrName, state.schema);
  return (0, import_schema_list.wrapInList)(type, attributes)(state, dispatch);
};
var commands = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  blur,
  clearContent,
  clearNodes,
  command,
  createParagraphNear,
  cut,
  deleteCurrentNode,
  deleteNode,
  deleteRange,
  deleteSelection,
  enter,
  exitCode,
  extendMarkRange,
  first,
  focus,
  forEach,
  insertContent,
  insertContentAt,
  joinBackward,
  joinDown,
  joinForward,
  joinItemBackward,
  joinItemForward,
  joinTextblockBackward,
  joinTextblockForward,
  joinUp,
  keyboardShortcut,
  lift,
  liftEmptyBlock,
  liftListItem,
  newlineInCode,
  resetAttributes,
  scrollIntoView,
  selectAll,
  selectNodeBackward,
  selectNodeForward,
  selectParentNode,
  selectTextblockEnd,
  selectTextblockStart,
  setContent,
  setMark,
  setMeta,
  setNode,
  setNodeSelection,
  setTextSelection,
  sinkListItem,
  splitBlock,
  splitListItem,
  toggleList,
  toggleMark,
  toggleNode,
  toggleWrap,
  undoInputRule,
  unsetAllMarks,
  unsetMark,
  updateAttributes,
  wrapIn,
  wrapInList
});
var Commands = Extension.create({
  name: "commands",
  addCommands() {
    return {
      ...commands
    };
  }
});
var Drop = Extension.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [
      new import_state.Plugin({
        key: new import_state.PluginKey("tiptapDrop"),
        props: {
          handleDrop: (_, e, slice, moved) => {
            this.editor.emit("drop", {
              editor: this.editor,
              event: e,
              slice,
              moved
            });
          }
        }
      })
    ];
  }
});
var Editable = Extension.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [
      new import_state.Plugin({
        key: new import_state.PluginKey("editable"),
        props: {
          editable: () => this.editor.options.editable
        }
      })
    ];
  }
});
var focusEventsPluginKey = new import_state.PluginKey("focusEvents");
var FocusEvents = Extension.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor } = this;
    return [
      new import_state.Plugin({
        key: focusEventsPluginKey,
        props: {
          handleDOMEvents: {
            focus: (view, event) => {
              editor.isFocused = true;
              const transaction = editor.state.tr.setMeta("focus", { event }).setMeta("addToHistory", false);
              view.dispatch(transaction);
              return false;
            },
            blur: (view, event) => {
              editor.isFocused = false;
              const transaction = editor.state.tr.setMeta("blur", { event }).setMeta("addToHistory", false);
              view.dispatch(transaction);
              return false;
            }
          }
        }
      })
    ];
  }
});
var Keymap = Extension.create({
  name: "keymap",
  addKeyboardShortcuts() {
    const handleBackspace = () => this.editor.commands.first(({ commands: commands2 }) => [
      () => commands2.undoInputRule(),
      // maybe convert first text block node to default node
      () => commands2.command(({ tr }) => {
        const { selection, doc } = tr;
        const { empty, $anchor } = selection;
        const { pos, parent } = $anchor;
        const $parentPos = $anchor.parent.isTextblock && pos > 0 ? tr.doc.resolve(pos - 1) : $anchor;
        const parentIsIsolating = $parentPos.parent.type.spec.isolating;
        const parentPos = $anchor.pos - $anchor.parentOffset;
        const isAtStart = parentIsIsolating && $parentPos.parent.childCount === 1 ? parentPos === $anchor.pos : import_state.Selection.atStart(doc).from === pos;
        if (!empty || !parent.type.isTextblock || parent.textContent.length || !isAtStart || isAtStart && $anchor.parent.type.name === "paragraph") {
          return false;
        }
        return commands2.clearNodes();
      }),
      () => commands2.deleteSelection(),
      () => commands2.joinBackward(),
      () => commands2.selectNodeBackward()
    ]);
    const handleDelete = () => this.editor.commands.first(({ commands: commands2 }) => [
      () => commands2.deleteSelection(),
      () => commands2.deleteCurrentNode(),
      () => commands2.joinForward(),
      () => commands2.selectNodeForward()
    ]);
    const handleEnter = () => this.editor.commands.first(({ commands: commands2 }) => [
      () => commands2.newlineInCode(),
      () => commands2.createParagraphNear(),
      () => commands2.liftEmptyBlock(),
      () => commands2.splitBlock()
    ]);
    const baseKeymap = {
      Enter: handleEnter,
      "Mod-Enter": () => this.editor.commands.exitCode(),
      Backspace: handleBackspace,
      "Mod-Backspace": handleBackspace,
      "Shift-Backspace": handleBackspace,
      Delete: handleDelete,
      "Mod-Delete": handleDelete,
      "Mod-a": () => this.editor.commands.selectAll()
    };
    const pcKeymap = {
      ...baseKeymap
    };
    const macKeymap = {
      ...baseKeymap,
      "Ctrl-h": handleBackspace,
      "Alt-Backspace": handleBackspace,
      "Ctrl-d": handleDelete,
      "Ctrl-Alt-Backspace": handleDelete,
      "Alt-Delete": handleDelete,
      "Alt-d": handleDelete,
      "Ctrl-a": () => this.editor.commands.selectTextblockStart(),
      "Ctrl-e": () => this.editor.commands.selectTextblockEnd()
    };
    if (isiOS() || isMacOS()) {
      return macKeymap;
    }
    return pcKeymap;
  },
  addProseMirrorPlugins() {
    return [
      // With this plugin we check if the whole document was selected and deleted.
      // In this case we will additionally call `clearNodes()` to convert e.g. a heading
      // to a paragraph if necessary.
      // This is an alternative to ProseMirror's `AllSelection`, which doesn’t work well
      // with many other commands.
      new import_state.Plugin({
        key: new import_state.PluginKey("clearDocument"),
        appendTransaction: (transactions, oldState, newState) => {
          if (transactions.some((tr2) => tr2.getMeta("composition"))) {
            return;
          }
          const docChanges = transactions.some((transaction) => transaction.docChanged) && !oldState.doc.eq(newState.doc);
          const ignoreTr = transactions.some((transaction) => transaction.getMeta("preventClearDocument"));
          if (!docChanges || ignoreTr) {
            return;
          }
          const { empty, from, to } = oldState.selection;
          const allFrom = import_state.Selection.atStart(oldState.doc).from;
          const allEnd = import_state.Selection.atEnd(oldState.doc).to;
          const allWasSelected = from === allFrom && to === allEnd;
          if (empty || !allWasSelected) {
            return;
          }
          const isEmpty = isNodeEmpty(newState.doc);
          if (!isEmpty) {
            return;
          }
          const tr = newState.tr;
          const state = createChainableState({
            state: newState,
            transaction: tr
          });
          const { commands: commands2 } = new CommandManager({
            editor: this.editor,
            state
          });
          commands2.clearNodes();
          if (!tr.steps.length) {
            return;
          }
          return tr;
        }
      })
    ];
  }
});
var Paste = Extension.create({
  name: "paste",
  addProseMirrorPlugins() {
    return [
      new import_state.Plugin({
        key: new import_state.PluginKey("tiptapPaste"),
        props: {
          handlePaste: (_view, e, slice) => {
            this.editor.emit("paste", {
              editor: this.editor,
              event: e,
              slice
            });
          }
        }
      })
    ];
  }
});
var Tabindex = Extension.create({
  name: "tabindex",
  addProseMirrorPlugins() {
    return [
      new import_state.Plugin({
        key: new import_state.PluginKey("tabindex"),
        props: {
          attributes: () => this.editor.isEditable ? { tabindex: "0" } : {}
        }
      })
    ];
  }
});
var Node2 = class _Node {
  constructor(config = {}) {
    this.type = "node";
    this.name = "node";
    this.parent = null;
    this.child = null;
    this.config = {
      name: this.name,
      defaultOptions: {}
    };
    this.config = {
      ...this.config,
      ...config
    };
    this.name = this.config.name;
    if (config.defaultOptions && Object.keys(config.defaultOptions).length > 0) {
      console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${this.name}".`);
    }
    this.options = this.config.defaultOptions;
    if (this.config.addOptions) {
      this.options = callOrReturn(getExtensionField(this, "addOptions", {
        name: this.name
      }));
    }
    this.storage = callOrReturn(getExtensionField(this, "addStorage", {
      name: this.name,
      options: this.options
    })) || {};
  }
  static create(config = {}) {
    return new _Node(config);
  }
  configure(options = {}) {
    const extension = this.extend({
      ...this.config,
      addOptions: () => {
        return mergeDeep(this.options, options);
      }
    });
    extension.name = this.name;
    extension.parent = this.parent;
    return extension;
  }
  extend(extendedConfig = {}) {
    const extension = new _Node(extendedConfig);
    extension.parent = this;
    this.child = extension;
    extension.name = extendedConfig.name ? extendedConfig.name : extension.parent.name;
    if (extendedConfig.defaultOptions && Object.keys(extendedConfig.defaultOptions).length > 0) {
      console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${extension.name}".`);
    }
    extension.options = callOrReturn(getExtensionField(extension, "addOptions", {
      name: extension.name
    }));
    extension.storage = callOrReturn(getExtensionField(extension, "addStorage", {
      name: extension.name,
      options: extension.options
    }));
    return extension;
  }
};

// src/package/extensions/calloutExtension.ts
var CalloutExtension = Node2.create({
  name: "callout",
  group: "block",
  content: "block+",
  defining: true,
  addAttributes() {
    return {
      kind: {
        default: "info",
        parseHTML: (element) => element.getAttribute("data-kind") ?? "info",
        renderHTML: (attributes) => ({ "data-kind": attributes.kind })
      }
    };
  },
  parseHTML() {
    return [{ tag: "aside[data-type='callout']" }];
  },
  renderHTML({ HTMLAttributes }) {
    return ["aside", mergeAttributes(HTMLAttributes, { "data-type": "callout", class: "nt-callout" }), 0];
  },
  addCommands() {
    return {
      setCallout: (kind = "info") => ({ commands: commands2 }) => commands2.wrapIn(this.name, { kind })
    };
  }
});

// src/package/extensions/placeholderExtension.ts
var import_extension_placeholder = __toESM(require("@tiptap/extension-placeholder"), 1);

// src/package/extensions/resizableImageExtension.ts
var import_extension_image = __toESM(require("@tiptap/extension-image"), 1);
var ResizableImageExtension = import_extension_image.default.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      width: {
        default: null,
        parseHTML: (element) => element.getAttribute("width"),
        renderHTML: (attributes) => attributes.width ? { width: attributes.width } : {}
      },
      align: {
        default: "center",
        parseHTML: (element) => element.getAttribute("data-align") ?? "center",
        renderHTML: (attributes) => ({ "data-align": attributes.align })
      },
      caption: {
        default: null,
        parseHTML: (element) => element.getAttribute("data-caption"),
        renderHTML: (attributes) => attributes.caption ? { "data-caption": attributes.caption } : {}
      },
      rounded: {
        default: false,
        parseHTML: (element) => element.getAttribute("data-rounded") === "true",
        renderHTML: (attributes) => attributes.rounded ? { "data-rounded": "true" } : {}
      }
    };
  }
});

// src/package/extensions/createEditorExtensions.ts
function createEditorExtensions(placeholder = "Start writing...", extraExtensions = []) {
  return [
    import_starter_kit.default.configure({
      heading: { levels: [1, 2, 3, 4, 5, 6] }
    }),
    import_extension_underline.default,
    import_extension_superscript.default,
    import_extension_subscript.default,
    import_extension_text_style.default,
    import_extension_color.default,
    import_extension_highlight.default.configure({ multicolor: true }),
    import_extension_link.default.configure({
      openOnClick: false,
      autolink: true,
      linkOnPaste: true,
      HTMLAttributes: { rel: "noopener noreferrer", target: "_blank" }
    }),
    ResizableImageExtension.configure({ allowBase64: true, inline: false }),
    import_extension_text_align.default.configure({ types: ["heading", "paragraph"] }),
    import_extension_task_list.default,
    import_extension_task_item.default.configure({ nested: true }),
    import_extension_table.default.configure({ resizable: true }),
    import_extension_table_row.default,
    import_extension_table_header.default,
    import_extension_table_cell.default,
    import_extension_character_count.default,
    CalloutExtension,
    import_extension_placeholder.default.configure({ placeholder }),
    ...extraExtensions
  ];
}

// src/package/hooks/useNovaEditor.ts
function useNovaEditor(props) {
  const pluginExtensions = (0, import_react10.useMemo)(() => props.plugins?.flatMap((plugin) => plugin.extensions ?? []) ?? [], [props.plugins]);
  const extensions = (0, import_react10.useMemo)(
    () => createEditorExtensions(props.placeholder, [...pluginExtensions, ...props.extensions ?? []]),
    [pluginExtensions, props.extensions, props.placeholder]
  );
  return (0, import_react11.useEditor)({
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

// src/package/utils/editorUtils.ts
function getCurrentBlockType(editor) {
  if (!editor) return "none";
  if (editor.isActive("heading", { level: 1 })) return "Heading 1";
  if (editor.isActive("heading", { level: 2 })) return "Heading 2";
  if (editor.isActive("heading", { level: 3 })) return "Heading 3";
  if (editor.isActive("bulletList")) return "Bullet list";
  if (editor.isActive("orderedList")) return "Numbered list";
  if (editor.isActive("taskList")) return "Task list";
  if (editor.isActive("blockquote")) return "Quote";
  if (editor.isActive("codeBlock")) return "Code block";
  if (editor.isActive("table")) return "Table";
  if (editor.isActive("callout")) return "Callout";
  return "Paragraph";
}

// src/package/hooks/useEditorStats.ts
function useEditorStats(editor) {
  const text = editor?.getText() ?? "";
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const characters = text.length;
  const paragraphs = editor?.state.doc.content.childCount ?? 0;
  return {
    words,
    characters,
    paragraphs,
    readingTime: Math.max(1, Math.ceil(words / 220)),
    blockType: getCurrentBlockType(editor)
  };
}

// src/package/hooks/useEditorShortcuts.ts
var import_react12 = require("react");
function useEditorShortcuts(editor, onSave) {
  (0, import_react12.useEffect)(() => {
    if (!editor || typeof window === "undefined") return;
    const handle = (event) => {
      const mod = event.metaKey || event.ctrlKey;
      if (!mod) return;
      if (event.key.toLowerCase() === "s") {
        event.preventDefault();
        onSave?.({ editor, ...serializeEditor(editor) });
      }
      if (event.altKey && ["1", "2", "3"].includes(event.key)) {
        event.preventDefault();
        editor.chain().focus().toggleHeading({ level: Number(event.key) }).run();
      }
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [editor, onSave]);
}

// src/package/hooks/useControlledEditorState.ts
var import_react13 = require("react");
function useControlledEditorState(editor, value) {
  const lastValue = (0, import_react13.useRef)(value);
  (0, import_react13.useEffect)(() => {
    if (!editor || value === void 0 || value === lastValue.current) return;
    const current = typeof value === "string" ? editor.getHTML() : JSON.stringify(editor.getJSON());
    const next = typeof value === "string" ? value : JSON.stringify(value);
    if (current !== next) editor.commands.setContent(value, false);
    lastValue.current = value;
  }, [editor, value]);
  return {
    markCommitted: (value2) => {
      lastValue.current = value2;
    }
  };
}

// src/package/themes/themeTokens.ts
var themeTokenMap = {
  light: {
    accent: "#2563eb",
    background: "#f8fafc",
    surface: "#ffffff",
    surfaceMuted: "#f1f5f9",
    border: "#dbe3ef",
    text: "#0f172a",
    mutedText: "#64748b",
    foreground: "#0f172a",
    muted: "#64748b",
    toolbarBackground: "#ffffff",
    editorBackground: "#ffffff",
    popoverBackground: "#ffffff",
    headingFont: "Inter, ui-sans-serif, system-ui, sans-serif",
    radius: "14px",
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
    shadow: "0 18px 60px rgba(15, 23, 42, 0.10)"
  },
  dark: {
    accent: "#38bdf8",
    background: "#111827",
    surface: "#172033",
    surfaceMuted: "#202a3e",
    border: "#334155",
    text: "#f8fafc",
    mutedText: "#94a3b8",
    foreground: "#f8fafc",
    muted: "#94a3b8",
    toolbarBackground: "#111827",
    editorBackground: "#172033",
    popoverBackground: "#172033",
    headingFont: "Inter, ui-sans-serif, system-ui, sans-serif",
    radius: "14px",
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
    shadow: "0 24px 80px rgba(0, 0, 0, 0.34)"
  },
  minimal: {
    accent: "#111827",
    background: "#ffffff",
    surface: "#ffffff",
    surfaceMuted: "#f7f7f8",
    border: "#e5e7eb",
    text: "#111827",
    mutedText: "#6b7280",
    foreground: "#111827",
    muted: "#6b7280",
    toolbarBackground: "#ffffff",
    editorBackground: "#ffffff",
    popoverBackground: "#ffffff",
    headingFont: "Inter, ui-sans-serif, system-ui, sans-serif",
    radius: "8px",
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
    shadow: "none"
  },
  glass: {
    accent: "#0891b2",
    background: "#eef8fb",
    surface: "rgba(255, 255, 255, 0.72)",
    surfaceMuted: "rgba(236, 254, 255, 0.72)",
    border: "rgba(14, 116, 144, 0.18)",
    text: "#0f172a",
    mutedText: "#46616e",
    foreground: "#0f172a",
    muted: "#46616e",
    toolbarBackground: "rgba(255, 255, 255, 0.72)",
    editorBackground: "rgba(255, 255, 255, 0.72)",
    popoverBackground: "rgba(255, 255, 255, 0.88)",
    headingFont: "Inter, ui-sans-serif, system-ui, sans-serif",
    radius: "18px",
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
    shadow: "0 22px 70px rgba(8, 145, 178, 0.18)"
  },
  docs: {
    accent: "#1a73e8",
    background: "#f8fafd",
    surface: "#ffffff",
    surfaceMuted: "#eef3fb",
    border: "#d7deea",
    text: "#202124",
    mutedText: "#5f6368",
    foreground: "#202124",
    muted: "#5f6368",
    toolbarBackground: "#ffffff",
    editorBackground: "#ffffff",
    popoverBackground: "#ffffff",
    headingFont: "Inter, Arial, sans-serif",
    radius: "10px",
    fontFamily: "Inter, Arial, sans-serif",
    shadow: "0 12px 36px rgba(60, 64, 67, 0.14)"
  },
  notion: {
    accent: "#2f6f64",
    background: "#fbfbfa",
    surface: "#ffffff",
    surfaceMuted: "#f1f1ef",
    border: "#e4e3df",
    text: "#2f3437",
    mutedText: "#787774",
    foreground: "#2f3437",
    muted: "#787774",
    toolbarBackground: "#fbfbfa",
    editorBackground: "#ffffff",
    popoverBackground: "#ffffff",
    headingFont: "Inter, ui-sans-serif, system-ui, sans-serif",
    radius: "8px",
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
    shadow: "0 16px 44px rgba(55, 53, 47, 0.10)"
  },
  medium: {
    accent: "#111827",
    background: "#fffdf8",
    surface: "#ffffff",
    surfaceMuted: "#f6f3ea",
    border: "#e7e2d4",
    text: "#1f2937",
    mutedText: "#6b7280",
    foreground: "#1f2937",
    muted: "#6b7280",
    toolbarBackground: "#ffffff",
    editorBackground: "#fffdf8",
    popoverBackground: "#ffffff",
    headingFont: "Georgia, ui-serif, serif",
    radius: "12px",
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
    shadow: "0 18px 54px rgba(31, 41, 55, 0.09)"
  },
  editorial: {
    accent: "#be123c",
    background: "#f8fafc",
    surface: "#ffffff",
    surfaceMuted: "#f1f5f9",
    border: "#dbe3ef",
    text: "#111827",
    mutedText: "#64748b",
    foreground: "#111827",
    muted: "#64748b",
    toolbarBackground: "#ffffff",
    editorBackground: "#ffffff",
    popoverBackground: "#ffffff",
    headingFont: "Georgia, ui-serif, serif",
    radius: "16px",
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
    shadow: "0 22px 70px rgba(190, 18, 60, 0.10)"
  },
  compact: {
    accent: "#0f766e",
    background: "#f8fafc",
    surface: "#ffffff",
    surfaceMuted: "#eef2f7",
    border: "#d8e0ec",
    text: "#0f172a",
    mutedText: "#64748b",
    foreground: "#0f172a",
    muted: "#64748b",
    toolbarBackground: "#f8fafc",
    editorBackground: "#ffffff",
    popoverBackground: "#ffffff",
    headingFont: "Inter, ui-sans-serif, system-ui, sans-serif",
    radius: "8px",
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
    shadow: "0 10px 30px rgba(15, 23, 42, 0.08)"
  }
};

// src/package/themes/defaultTheme.ts
function resolveThemeTokens(theme = "light", overrides, accentColor) {
  const normalizedTheme = theme === "system" ? "light" : theme;
  return {
    ...themeTokenMap[normalizedTheme],
    ...overrides,
    ...accentColor ? { accent: accentColor } : {}
  };
}
function themeStyle(tokens) {
  return {
    "--nt-accent": tokens.accent,
    "--nt-bg": tokens.background,
    "--nt-surface": tokens.surface,
    "--nt-surface-muted": tokens.surfaceMuted,
    "--nt-border": tokens.border,
    "--nt-text": tokens.text,
    "--nt-muted": tokens.mutedText,
    "--nt-foreground": tokens.foreground,
    "--nt-toolbar-bg": tokens.toolbarBackground,
    "--nt-editor-bg": tokens.editorBackground,
    "--nt-popover-bg": tokens.popoverBackground,
    "--nt-heading-font": tokens.headingFont,
    "--nt-radius": tokens.radius,
    "--nt-font": tokens.fontFamily,
    "--nt-shadow": tokens.shadow
  };
}

// src/package/editor/NovaTextEditor.tsx
var import_jsx_runtime20 = require("react/jsx-runtime");
function toCssSize(value) {
  return typeof value === "number" ? `${value}px` : value;
}
var NovaTextEditor = (0, import_react14.forwardRef)(function NovaTextEditor2(props, ref) {
  const editor = useNovaEditor(props);
  const { markCommitted } = useControlledEditorState(editor, props.value);
  const stats = useEditorStats(editor);
  useEditorShortcuts(editor, props.onSave);
  const tokens = (0, import_react14.useMemo)(() => resolveThemeTokens(props.theme, props.themeTokens, props.accentColor), [props.accentColor, props.theme, props.themeTokens]);
  const style = {
    ...themeStyle(tokens),
    minHeight: toCssSize(props.minHeight),
    maxHeight: toCssSize(props.maxHeight),
    height: toCssSize(props.height)
  };
  (0, import_react14.useImperativeHandle)(
    ref,
    () => ({
      editor,
      getHTML: () => editor?.getHTML() ?? "",
      getJSON: () => editor?.getJSON() ?? null,
      getMarkdown: () => htmlToMarkdown(editor?.getHTML() ?? ""),
      getText: () => editor?.getText() ?? "",
      setContent: (content) => {
        editor?.commands.setContent(content);
        markCommitted(content);
      },
      clearContent: () => editor?.commands.clearContent(),
      focus: () => editor?.commands.focus(),
      blur: () => editor?.commands.blur(),
      insertContent: (content) => editor?.commands.insertContent(content),
      insertTemplate: (template) => editor?.commands.setContent(template.content),
      exportContent: (format = props.outputFormat ?? "html") => editor ? outputForFormat(editor, format) : null
    }),
    [editor, markCommitted, props.outputFormat]
  );
  const toolbar = props.toolbarMode ?? props.toolbar ?? "classic";
  const canvasMode = props.canvasMode ?? (props.theme === "medium" ? "medium" : props.theme === "notion" ? "notion" : "document");
  return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(EditorProvider, { editor, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(EditorShell, { className: (0, import_clsx5.clsx)("nt-theme", `nt-theme-${props.theme ?? "light"}`, `nt-density-${props.toolbarDensity ?? "comfortable"}`, props.disabled && "is-disabled", props.className), style, children: [
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Toolbar, { editor, mode: toolbar, density: props.toolbarDensity, customItems: props.customToolbarItems, onSave: props.onSave, onImageUpload: props.onImageUpload ?? props.uploadImage }),
    /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: (0, import_clsx5.clsx)("nt-editor-frame", props.editorClassName), children: [
      props.bubbleToolbar !== false ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(BubbleToolbar, { editor }) : null,
      props.floatingToolbar !== false ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(FloatingToolbar, { editor }) : null,
      props.slashCommands !== false ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(SlashCommandMenu, { editor, customCommands: props.customSlashCommands }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(ContextualToolbar, { editor }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(EditorCanvas, { editor, mode: canvasMode, className: props.contentClassName })
    ] }),
    props.commandPalette !== false ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
      CommandPalette,
      {
        editor,
        actions: {
          save: () => editor && props.onSave?.({ editor, ...serializeEditor(editor) })
        }
      }
    ) : null,
    props.statusBar !== false ? /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("footer", { className: "nt-status-bar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("span", { children: [
        stats.words,
        " words"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("span", { children: [
        stats.characters,
        " characters"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("span", { children: [
        stats.readingTime,
        " min read"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("span", { children: [
        stats.paragraphs,
        " blocks"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { children: stats.blockType }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { children: props.outputFormat ?? "html" }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { children: props.theme ?? "light" }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { children: toolbar || "headless" }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(ShortcutsDialog, {})
    ] }) : null
  ] }) });
});

// src/package/templates/defaultTemplates.ts
var defaultTemplates = [
  {
    id: "blank-document",
    title: "Blank document",
    description: "A distraction-free starting point for notes, drafts, and long-form writing.",
    category: "writing",
    useCase: "General writing",
    difficulty: "Beginner",
    estimatedMinutes: 5,
    icon: "FileText",
    tags: ["blank", "notes", "draft"],
    content: "<h1>Untitled document</h1><p>Start writing...</p>"
  },
  {
    id: "blog-post",
    title: "Blog post",
    description: "A polished editorial outline with sections for argument, examples, and a CTA.",
    category: "writing",
    useCase: "Content marketing",
    difficulty: "Intermediate",
    estimatedMinutes: 45,
    icon: "Newspaper",
    tags: ["blog", "article", "medium"],
    content: "<h1>How to solve a meaningful problem</h1><p><em>A short subtitle that frames the promise of the article.</em></p><h2>Introduction</h2><p>Open with the reader's current situation and the tension they already feel.</p><h2>The problem</h2><p>Explain why the common approach breaks down, using one concrete example.</p><h2>Main points</h2><ul><li><p>Point one with a practical takeaway.</p></li><li><p>Point two with a supporting example.</p></li><li><p>Point three with a simple next step.</p></li></ul><h2>Summary</h2><p>Restate the core idea in plain language.</p><aside data-type='callout' data-kind='success'><p><strong>CTA:</strong> Invite the reader to try the product, subscribe, or share the post.</p></aside>"
  },
  {
    id: "technical-docs",
    title: "Technical documentation",
    description: "A complete developer documentation starter with API, examples, and troubleshooting.",
    category: "developer",
    useCase: "Developer docs",
    difficulty: "Advanced",
    estimatedMinutes: 60,
    icon: "Code2",
    tags: ["docs", "api", "developer"],
    content: "<h1>Technical documentation</h1><h2>Overview</h2><p>Describe what the package does and when to use it.</p><h2>Installation</h2><pre><code>npm install your-package</code></pre><h2>Usage</h2><p>Show the smallest working example.</p><h2>API reference</h2><table><tbody><tr><th>Prop</th><th>Type</th><th>Description</th></tr><tr><td>value</td><td>string</td><td>Controlled content value.</td></tr></tbody></table><h2>Configuration</h2><p>Document common options and defaults.</p><h2>Troubleshooting</h2><p>List common issues and fixes.</p><h2>FAQ</h2><p>Answer developer questions before they open an issue.</p>"
  },
  {
    id: "prd",
    title: "Product requirements document",
    description: "A production-ready PRD with goals, personas, user stories, metrics, risks, and timeline.",
    category: "business",
    useCase: "Product planning",
    difficulty: "Advanced",
    estimatedMinutes: 75,
    icon: "ClipboardList",
    tags: ["prd", "product", "planning"],
    content: "<h1>Product requirements document</h1><h2>Product overview</h2><p>Summarize the feature and the customer problem.</p><h2>Problem statement</h2><p>What pain exists today, who feels it, and why now?</p><h2>Goals</h2><ul><li><p>Improve activation by 15%.</p></li><li><p>Reduce support tickets for this workflow.</p></li></ul><h2>Non-goals</h2><p>Clarify what is intentionally out of scope.</p><h2>User personas</h2><p>Primary and secondary users.</p><h2>Core features</h2><p>Describe must-have capabilities.</p><h2>User stories</h2><ul><li><p>As an admin, I can configure the workflow without engineering help.</p></li></ul><h2>Success metrics</h2><p>Activation, retention, conversion, and qualitative feedback.</p><h2>Timeline</h2><p>Discovery, design, build, beta, launch.</p><h2>Risks</h2><aside data-type='callout' data-kind='warning'><p>Identify dependencies, edge cases, and rollout risk.</p></aside>"
  },
  {
    id: "meeting-notes",
    title: "Meeting notes",
    description: "Structured notes with agenda, decisions, action items, and next steps.",
    category: "business",
    useCase: "Team meetings",
    difficulty: "Beginner",
    estimatedMinutes: 20,
    icon: "CalendarDays",
    tags: ["meeting", "notes", "actions"],
    content: "<h1>Meeting title</h1><p><strong>Date:</strong> Today</p><p><strong>Attendees:</strong> Name, Name, Name</p><h2>Agenda</h2><ol><li><p>Review context</p></li><li><p>Discuss options</p></li><li><p>Decide next steps</p></li></ol><h2>Discussion notes</h2><p>Capture key points and tradeoffs.</p><h2>Decisions</h2><ul><li><p>Decision and owner.</p></li></ul><h2>Action items</h2><ul data-type='taskList'><li data-type='taskItem' data-checked='false'><label><input type='checkbox'><span></span></label><div><p>Follow up with stakeholder.</p></div></li></ul><h2>Next steps</h2><p>What happens after this meeting?</p>"
  },
  {
    id: "readme",
    title: "README file",
    description: "A strong open-source README with installation, usage, API, contribution, and license sections.",
    category: "developer",
    useCase: "Open source",
    difficulty: "Intermediate",
    estimatedMinutes: 35,
    icon: "BookOpen",
    tags: ["readme", "oss", "github"],
    content: "<h1>Project name</h1><p>A concise description of what this project does and why it exists.</p><h2>Features</h2><ul><li><p>Feature one</p></li><li><p>Feature two</p></li></ul><h2>Installation</h2><pre><code>npm install project-name</code></pre><h2>Usage</h2><pre><code>import { Example } from 'project-name';</code></pre><h2>API</h2><p>Document the main functions and props.</p><h2>Examples</h2><p>Link to demos or paste practical snippets.</p><h2>Contributing</h2><p>Explain local setup and pull request guidelines.</p><h2>License</h2><p>MIT</p>"
  },
  {
    id: "weekly-update",
    title: "Weekly update",
    description: "A crisp status update for teams, leadership, and client reporting.",
    category: "team",
    useCase: "Async updates",
    difficulty: "Beginner",
    estimatedMinutes: 25,
    icon: "TrendingUp",
    tags: ["weekly", "status", "team"],
    content: "<h1>Weekly update</h1><h2>Highlights</h2><ul><li><p>What moved forward this week.</p></li></ul><h2>Metrics</h2><table><tbody><tr><th>Metric</th><th>Current</th><th>Change</th></tr><tr><td>Activation</td><td>42%</td><td>+4%</td></tr></tbody></table><h2>Risks</h2><aside data-type='callout' data-kind='warning'><p>Call out blockers early.</p></aside><h2>Next week</h2><ul><li><p>Priority one</p></li></ul>"
  },
  {
    id: "case-study",
    title: "Customer case study",
    description: "A marketing story structure for problem, solution, implementation, and measurable results.",
    category: "marketing",
    useCase: "Customer proof",
    difficulty: "Intermediate",
    estimatedMinutes: 50,
    icon: "BadgeCheck",
    tags: ["case study", "marketing", "sales"],
    content: "<h1>Customer story</h1><p><em>How Company X achieved a measurable outcome with your product.</em></p><h2>Customer profile</h2><p>Who they are, team size, industry, and context.</p><h2>The challenge</h2><p>Describe the before state.</p><h2>The solution</h2><p>Explain the workflow and why it fit.</p><h2>Implementation</h2><p>Timeline, adoption, and support.</p><h2>Results</h2><ul><li><p>Reduced time by 32%.</p></li><li><p>Improved conversion by 18%.</p></li></ul><h2>Quote</h2><blockquote><p>Use a specific customer quote here.</p></blockquote>"
  },
  {
    id: "study-notes",
    title: "Study notes",
    description: "A focused learning template with summary, key concepts, examples, and review prompts.",
    category: "education",
    useCase: "Learning",
    difficulty: "Beginner",
    estimatedMinutes: 30,
    icon: "GraduationCap",
    tags: ["study", "learning", "notes"],
    content: "<h1>Study notes</h1><h2>Topic summary</h2><p>Explain the concept in your own words.</p><h2>Key concepts</h2><ul><li><p>Concept and definition.</p></li></ul><h2>Examples</h2><p>Work through a practical example.</p><h2>Questions</h2><ul><li><p>What do I still not understand?</p></li></ul><h2>Review checklist</h2><ul data-type='taskList'><li data-type='taskItem' data-checked='false'><label><input type='checkbox'><span></span></label><div><p>Explain the topic without notes.</p></div></li></ul>"
  }
];

// src/package/templates/templateRegistry.ts
function getTemplates(category) {
  return category ? defaultTemplates.filter((template) => template.category === category) : defaultTemplates;
}
function findTemplate(id, templates = defaultTemplates) {
  return templates.find((template) => template.id === id);
}
function searchTemplates(query, templates = defaultTemplates) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return templates;
  return templates.filter((template) => `${template.title} ${template.description} ${template.tags.join(" ")} ${template.category}`.toLowerCase().includes(normalized));
}

// src/package/utils/templateUtils.ts
function insertTemplate(editor, template) {
  if (!editor) return false;
  return editor.chain().focus().setContent(template.content).run();
}
function templateToPreview(template) {
  return template.content.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 180);
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  CalloutExtension,
  CommandPalette,
  NovaTextEditor,
  ResizableImageExtension,
  copyEditorOutput,
  createEditorExtensions,
  defaultTemplates,
  downloadEditorOutput,
  exportToHTML,
  exportToJSON,
  exportToMarkdown,
  exportToText,
  findTemplate,
  getCommandRegistry,
  getTemplates,
  htmlToMarkdown,
  insertTemplate,
  isValidUrl,
  resolveThemeTokens,
  searchTemplates,
  templateToPreview,
  themeTokenMap
});
//# sourceMappingURL=index.cjs.map