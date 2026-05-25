import { BarChart3, FileText, PackageCheck, Users } from "lucide-react";
import { Card } from "../../components/ui/card";

const stats = [
  ["Examples", "10", FileText],
  ["Exports", "4", PackageCheck],
  ["Toolbar modes", "5", BarChart3],
  ["Target apps", "React, Next, Remix", Users]
] as const;

export function DashboardPage() {
  return (
    <div className="grid gap-5">
      <div>
        <h1 className="text-3xl font-semibold">Library dashboard</h1>
        <p className="mt-2 text-slate-600">A product-style overview for demos, stakeholders, and package documentation.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label, value, Icon]) => (
          <Card key={label} className="p-5">
            <Icon className="text-cyan-700" size={20} />
            <strong className="mt-4 block text-2xl">{value}</strong>
            <span className="text-sm text-slate-500">{label}</span>
          </Card>
        ))}
      </div>
      <Card className="p-5">
        <h2 className="font-semibold">Package architecture</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
          `src/package` contains reusable editor code and exports. `src/demo` contains local storage, templates, dashboards, and docs. This split keeps the future npm package clean.
        </p>
      </Card>
    </div>
  );
}
