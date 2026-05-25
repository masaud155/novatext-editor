import { CodePreview } from "../components/CodePreview";
import { Card } from "../../components/ui/card";

const docs = [
  ["Introduction", "NovaText is a package-ready React editor built on Tiptap with premium controls and demo-only product surfaces."],
  ["Installation", "npm install @novatext/react-editor\nimport '@novatext/react-editor/styles.css';"],
  ["Basic usage", "const [content, setContent] = useState('');\n<NovaTextEditor value={content} onChange={setContent} />"],
  ["Controlled mode", "<NovaTextEditor value={content} onChange={setContent} outputFormat='html' />"],
  ["Uncontrolled mode", "<NovaTextEditor defaultValue='<p>Hello</p>' />"],
  ["Readonly mode", "<NovaTextEditor value={content} readOnly toolbar={false} />"],
  ["Toolbar modes", "<NovaTextEditor toolbarMode='classic' />\n<NovaTextEditor toolbarMode='ribbon' />\n<NovaTextEditor toolbarMode='minimal' />"],
  ["Themes", "<NovaTextEditor theme='docs' themeTokens={{ accent: '#2563eb', radius: '14px' }} />"],
  ["Templates", "import { defaultTemplates } from '@novatext/react-editor';\neditorRef.current?.insertTemplate(defaultTemplates[0]);"],
  ["Image upload", "<NovaTextEditor onImageUpload={async (file) => uploadImage(file)} />"],
  ["Export utilities", "import { exportToHTML, exportToMarkdown } from '@novatext/react-editor';"],
  ["Plugin system", "const plugin = { name: 'custom', extensions: [], toolbarItems: [], slashCommands: [] };"],
  ["Ref API", "editorRef.current.getHTML();\neditorRef.current.clearContent();\neditorRef.current.exportContent('markdown');"],
  ["Next.js", "'use client';\nconst NovaTextEditor = dynamic(() => import('@novatext/react-editor').then((m) => m.NovaTextEditor), { ssr: false });"]
];

export function DocsPage() {
  return (
    <div className="docs-page">
      <section className="page-intro">
        <div>
          <span className="eyebrow">Package documentation</span>
          <h1>Everything needed to adopt NovaText in modern React apps.</h1>
          <p>Usage examples cover controlled mode, toolbar modes, themes, templates, exports, plugins, refs, and Next.js client wrappers.</p>
        </div>
      </section>
      <div className="docs-grid">
        {docs.map(([title, code]) => (
          <Card key={title} className="docs-section">
            <h2>{title}</h2>
            <CodePreview code={code} />
          </Card>
        ))}
      </div>
    </div>
  );
}
