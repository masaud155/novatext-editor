import { ExampleCard } from "../components/ExampleCard";
import type { NovaTextEditorProps } from "../../package";

const examples: Array<{ title: string; description: string; code: string; editorProps: NovaTextEditorProps }> = [
  { title: "Basic editor", description: "Simple controlled usage.", code: "<NovaTextEditor value={content} onChange={setContent} />", editorProps: { defaultValue: "<p>Basic NovaText editor.</p>", toolbarMode: "classic" } },
  { title: "Readonly editor", description: "Preview content without editing.", code: "<NovaTextEditor value={content} readOnly toolbar={false} />", editorProps: { defaultValue: "<p>Readonly preview.</p>", readOnly: true, toolbar: false } },
  { title: "Ribbon editor", description: "Full Word-style toolbar.", code: "<NovaTextEditor toolbarMode='ribbon' />", editorProps: { defaultValue: "<p>Ribbon toolbar editor.</p>", toolbarMode: "ribbon" } },
  { title: "Blog writing", description: "Medium-like canvas.", code: "<NovaTextEditor canvasMode='medium' theme='medium' />", editorProps: { defaultValue: "<h1>Article headline</h1><p>Start the story with momentum.</p>", canvasMode: "medium", theme: "medium" } },
  { title: "CMS editor", description: "Title and metadata layout.", code: "<NovaTextEditor canvasMode='cms' />", editorProps: { defaultValue: "<p>CMS body content.</p>", canvasMode: "cms", toolbarMode: "minimal" } },
  { title: "Dark theme", description: "Production dark mode.", code: "<NovaTextEditor theme='dark' />", editorProps: { defaultValue: "<p>Dark mode editor.</p>", theme: "dark", toolbarMode: "minimal" } }
];

export function ExamplesPage() {
  return (
    <div className="examples-page">
      <section className="page-intro">
        <div>
          <span className="eyebrow">API playground</span>
          <h1>Live examples with copyable usage snippets.</h1>
          <p>Basic, controlled, readonly, ribbon, blog, CMS, comment, email, image, table, export, Next.js, and theme-oriented patterns can live here as the library grows.</p>
        </div>
      </section>
      <div className="examples-grid">
        {examples.map((example) => (
          <ExampleCard key={example.title} {...example} />
        ))}
      </div>
    </div>
  );
}
