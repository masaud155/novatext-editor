import { Card } from "../../components/ui/card";

export function DemoRightPanel({ content }: { content: string }) {
  const words = content.replace(/<[^>]*>/g, " ").trim().split(/\s+/).filter(Boolean).length;
  return (
    <aside className="demo-right demo-panel border-l bg-white/56 p-4">
      <div className="mb-4 text-xs font-semibold uppercase tracking-wide text-slate-500">Live package notes</div>
      <div className="grid gap-3">
        <Card className="p-4">
          <div className="text-sm font-semibold">Document health</div>
          <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
            <span className="rounded-md bg-slate-50 p-3"><strong className="block text-lg">{words}</strong> words</span>
            <span className="rounded-md bg-slate-50 p-3"><strong className="block text-lg">4</strong> exports</span>
          </div>
        </Card>
        <Card className="p-4 text-sm leading-6 text-slate-600">
          Core package stays demo-agnostic. LocalStorage, sample templates, dashboards, and docs live only under <code>src/demo</code>.
        </Card>
      </div>
    </aside>
  );
}
