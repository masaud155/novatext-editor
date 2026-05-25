import { DemoRightPanel } from "./DemoRightPanel";
import { DemoSidebar } from "./DemoSidebar";
import { DemoTopbar } from "./DemoTopbar";

export function DemoShell({ page, setPage, content, children }: { page: string; setPage: (page: string) => void; content: string; children: React.ReactNode }) {
  return (
    <div className="demo-shell">
      <DemoTopbar page={page} setPage={setPage} />
      <div className="demo-layout">
        <DemoSidebar page={page} setPage={setPage} />
        <main className="min-w-0 p-4 md:p-6">{children}</main>
        <DemoRightPanel content={content} />
      </div>
    </div>
  );
}
