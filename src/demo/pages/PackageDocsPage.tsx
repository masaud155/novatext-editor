import { Card } from "../../components/ui/card";

const sections = [
  ["Installation", "npm install @novatext/react-editor"],
  ["Basic usage", "import { NovaTextEditor } from '@novatext/react-editor'; import '@novatext/react-editor/styles.css';"],
  ["Controlled mode", "<NovaTextEditor value={content} onChange={setContent} outputFormat='html' />"],
  ["Uncontrolled mode", "<NovaTextEditor defaultValue='<p>Hello</p>' />"],
  ["Readonly mode", "<NovaTextEditor value={content} readOnly toolbar={false} />"],
  ["Custom theme", "<NovaTextEditor theme='light' themeTokens={{ accent: '#0891b2', radius: '12px' }} />"],
  ["Image upload", "<NovaTextEditor onImageUpload={async (file) => uploadToServer(file)} />"],
  ["Plugin system", "const plugin = { name: 'custom', toolbarItems: [], slashCommands: [], extensions: [] };"],
  ["Next.js", "'use client'; const NovaTextEditor = dynamic(() => import('@novatext/react-editor').then(m => m.NovaTextEditor), { ssr: false });"]
];

export function PackageDocsPage() {
  return (
    <div className="grid gap-5">
      <div>
        <h1 className="text-3xl font-semibold">Package documentation</h1>
        <p className="mt-2 text-slate-600">API notes for publishing NovaText as `@novatext/react-editor`.</p>
      </div>
      <div className="grid gap-3">
        {sections.map(([title, body]) => (
          <Card key={title} className="p-5">
            <h2 className="font-semibold">{title}</h2>
            <pre className="mt-3 overflow-auto rounded-md bg-slate-950 p-4 text-sm text-slate-100"><code>{body}</code></pre>
          </Card>
        ))}
      </div>
      <Card className="p-5">
        <h2 className="font-semibold">Props API</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Supports value, defaultValue, onChange, onUpdate, onSave, placeholder, readOnly, disabled, autoFocus, size constraints, theme, themeTokens, toolbar modes, bubble/floating/slash controls, statusBar, outputFormat, extensions, plugins, custom toolbar items, custom slash commands, image upload callbacks, export callbacks, error callbacks, and debounceMs.
        </p>
      </Card>
    </div>
  );
}
