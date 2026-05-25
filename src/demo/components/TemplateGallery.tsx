import { defaultTemplates } from "../../package";
import { Card } from "../../components/ui/card";

export function TemplateGallery({ onUse, compact = false }: { onUse: (content: string) => void; compact?: boolean }) {
  const templates = compact ? defaultTemplates.slice(0, 4) : defaultTemplates;
  return (
    <div className="template-mini-grid">
      {templates.map((template) => (
        <Card key={template.title} className="template-mini-card">
          <span>{template.category}</span>
          <h3>{template.title}</h3>
          <p>{template.description}</p>
          <button onClick={() => onUse(template.content)}>
            Use template
          </button>
        </Card>
      ))}
    </div>
  );
}
