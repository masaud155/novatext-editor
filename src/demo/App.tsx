import { useState } from "react";
import { DemoShell } from "./components/DemoShell";
import { useDemoDocuments } from "./hooks/useDemoDocuments";
import { EditorDemoPage } from "./pages/EditorDemoPage";
import { DashboardPage } from "./pages/DashboardPage";
import { PackageDocsPage } from "./pages/PackageDocsPage";

export function App() {
  const [page, setPage] = useState("editor");
  const { content, setContent } = useDemoDocuments();

  return (
    <DemoShell page={page} setPage={setPage} content={content}>
      {page === "dashboard" ? <DashboardPage /> : page === "docs" ? <PackageDocsPage /> : <EditorDemoPage content={content} setContent={setContent} />}
    </DemoShell>
  );
}
