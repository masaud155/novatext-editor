import { useRef, useState } from "react";
import { Download, Moon, Sun } from "lucide-react";
import { NovaTextEditor, type NovaTextEditorHandle, type NovaOutputFormat, type ToolbarMode } from "../../package";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { Select } from "../../components/ui/select";
import { FeatureShowcase } from "../components/FeatureShowcase";
import { TemplateGallery } from "../components/TemplateGallery";

export function EditorDemoPage({ content, setContent }: { content: string; setContent: (value: string) => void }) {
  const editorRef = useRef<NovaTextEditorHandle>(null);
  const [toolbar, setToolbar] = useState<ToolbarMode>("classic");
  const [theme, setTheme] = useState<"light" | "dark" | "docs" | "notion" | "glass">("docs");
  const [format, setFormat] = useState<NovaOutputFormat>("html");
  const [readonly, setReadonly] = useState(false);

  return (
    <div className="grid gap-5">
      <section className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-semibold tracking-normal text-slate-950">Advanced React editor playground</h1>
          <p className="mt-2 max-w-3xl text-slate-600">A package-ready rich text editor with modern controls, exports, themes, and a clean API surface.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => editorRef.current?.focus()}>Focus</Button>
          <Button onClick={() => editorRef.current?.clearContent()}>Clear</Button>
          <Button onClick={() => navigator.clipboard?.writeText(editorRef.current?.getMarkdown() ?? "")}>
            <Download size={15} /> Copy Markdown
          </Button>
        </div>
      </section>

      <FeatureShowcase />

      <Card className="p-3">
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <label className="text-sm font-medium">Toolbar <Select value={toolbar} onChange={(event) => setToolbar(event.target.value as ToolbarMode)}><option>classic</option><option>ribbon</option><option>minimal</option><option>floating</option><option>none</option></Select></label>
          <label className="text-sm font-medium">Theme <Select value={theme} onChange={(event) => setTheme(event.target.value as typeof theme)}><option>docs</option><option>light</option><option>dark</option><option>notion</option><option>glass</option></Select></label>
          <label className="text-sm font-medium">Output <Select value={format} onChange={(event) => setFormat(event.target.value as NovaOutputFormat)}><option>html</option><option>markdown</option><option>text</option><option>json</option></Select></label>
          <Button onClick={() => setReadonly((next) => !next)}>{readonly ? <Sun size={15} /> : <Moon size={15} />}{readonly ? "Editing" : "Readonly"}</Button>
        </div>
        <NovaTextEditor
          ref={editorRef}
          value={content}
          onChange={setContent}
          placeholder="Write something amazing..."
          toolbar={toolbar}
          theme={theme}
          outputFormat={format}
          minHeight={520}
          readOnly={readonly}
          onSave={({ html }) => setContent(html)}
          onImageUpload={async (file) => URL.createObjectURL(file)}
          statusBar
          bubbleToolbar
          floatingToolbar
          slashCommands
        />
      </Card>

      <TemplateGallery onUse={setContent} />

      <section className="grid gap-4 xl:grid-cols-3">
        <Card className="p-4">
          <h2 className="font-semibold">Minimal toolbar</h2>
          <NovaTextEditor defaultValue="<p>Minimal writing mode.</p>" toolbar="minimal" theme="minimal" statusBar={false} minHeight={180} />
        </Card>
        <Card className="p-4">
          <h2 className="font-semibold">Readonly</h2>
          <NovaTextEditor defaultValue="<p>Readonly editor content for previews.</p>" toolbar={false} readOnly theme="notion" minHeight={180} />
        </Card>
        <Card className="p-4">
          <h2 className="font-semibold">Dark theme</h2>
          <NovaTextEditor defaultValue="<p>Dark mode with the same API.</p>" toolbar="minimal" theme="dark" minHeight={180} />
        </Card>
      </section>
    </div>
  );
}
