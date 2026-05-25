import { useState } from "react";
import { Search, Star } from "lucide-react";
import type { NovaTemplate } from "../templates/templateTypes";
import { defaultTemplates } from "../templates/defaultTemplates";
import { searchTemplates, getTemplates } from "../templates/templateRegistry";
import { templateToPreview } from "../utils/templateUtils";

interface TemplatePickerProps {
  templates?: NovaTemplate[];
  onUse: (template: NovaTemplate) => void;
}

export function TemplatePicker({ templates = defaultTemplates, onUse }: TemplatePickerProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const base = category === "all" ? templates : getTemplates(category as NovaTemplate["category"]).filter((template) => templates.some((item) => item.id === template.id));
  const visible = searchTemplates(query, base);

  return (
    <div className="nt-template-picker">
      <div className="nt-template-picker-header">
        <div>
          <strong>Template gallery</strong>
          <span>Professional starters for writing, docs, business, and teams.</span>
        </div>
        <label>
          <Search size={15} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search templates" />
        </label>
      </div>
      <div className="nt-template-tabs">
        {["all", "writing", "business", "developer", "marketing", "education", "team"].map((item) => (
          <button key={item} type="button" className={category === item ? "is-active" : ""} onClick={() => setCategory(item)}>
            {item}
          </button>
        ))}
      </div>
      <div className="nt-template-grid">
        {visible.map((template) => (
          <article key={template.id} className="nt-template-card">
            <button className="nt-template-fav" aria-label={`Favorite ${template.title}`} type="button">
              <Star size={14} />
            </button>
            <span className="nt-template-icon">{template.icon.slice(0, 2)}</span>
            <h3>{template.title}</h3>
            <p>{template.description}</p>
            <small>{templateToPreview(template)}</small>
            <div>
              <span>{template.category}</span>
              <span>{template.estimatedMinutes} min</span>
              <span>{template.difficulty}</span>
            </div>
            <button type="button" onClick={() => onUse(template)}>
              Use template
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
