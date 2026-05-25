import { templates } from "../data/templates";
import { Card } from "../../components/ui/card";

export function TemplateGallery({ onUse }: { onUse: (content: string) => void }) {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {templates.map((template) => (
        <Card key={template.title} className="p-4">
          <h3 className="text-sm font-semibold">{template.title}</h3>
          <p className="mt-2 text-sm text-slate-600">A clean starter document for common editor workflows.</p>
          <button className="mt-4 rounded-md bg-slate-900 px-3 py-2 text-sm text-white" onClick={() => onUse(template.body)}>
            Use template
          </button>
        </Card>
      ))}
    </div>
  );
}
