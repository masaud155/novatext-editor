import { useState } from "react";
import { DemoShell } from "./components/DemoShell";
import { useDemoDocuments } from "./hooks/useDemoDocuments";
import { useDemoSettings } from "./hooks/useDemoSettings";
import { EditorPlayground } from "./pages/EditorPlayground";
import { TemplateGalleryPage } from "./pages/TemplateGalleryPage";
import { ExamplesPage } from "./pages/ExamplesPage";
import { FeatureShowcasePage } from "./pages/FeatureShowcasePage";
import { DocsPage } from "./pages/DocsPage";

export function App() {
  const [page, setPage] = useState("editor");
  const { content, setContent } = useDemoDocuments();
  const [settings, setSettings] = useDemoSettings();

  return (
    <DemoShell page={page} setPage={setPage} content={content}>
      {page === "templates" ? (
        <TemplateGalleryPage onUse={(templateContent) => {
          setContent(templateContent);
          setPage("editor");
        }} />
      ) : page === "examples" ? (
        <ExamplesPage />
      ) : page === "features" || page === "themes" || page === "accessibility" ? (
        <FeatureShowcasePage />
      ) : page === "docs" ? (
        <DocsPage />
      ) : (
        <EditorPlayground content={content} setContent={setContent} settings={settings} setSettings={setSettings} openTemplates={() => setPage("templates")} />
      )}
    </DemoShell>
  );
}
