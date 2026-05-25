import { useMemo, useState } from "react";
import { Plus, Search, Star } from "lucide-react";
import { defaultTemplates, templateToPreview, type NovaTemplate } from "../../package";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { Select } from "../../components/ui/select";
import { useLocalStorage } from "../hooks/useLocalStorage";

export function TemplateGalleryPage({ onUse }: { onUse: (content: string) => void }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [favorites, setFavorites] = useLocalStorage<string[]>("novatext-favorite-templates", []);
  const [customTemplates, setCustomTemplates] = useLocalStorage<NovaTemplate[]>("novatext-custom-templates", []);
  const [draftTitle, setDraftTitle] = useState("Custom launch note");
  const templates = [...defaultTemplates, ...customTemplates];
  const visible = useMemo(
    () =>
      templates.filter((template) => {
        const categoryMatch = category === "all" || template.category === category;
        const queryMatch = `${template.title} ${template.description} ${template.tags.join(" ")}`.toLowerCase().includes(query.toLowerCase());
        return categoryMatch && queryMatch;
      }),
    [category, query, templates]
  );

  const saveCustom = () => {
    setCustomTemplates([
      {
        id: `custom-${Date.now()}`,
        title: draftTitle,
        description: "A custom template saved inside the demo app.",
        category: "writing",
        useCase: "Custom",
        difficulty: "Beginner",
        estimatedMinutes: 15,
        icon: "Pen",
        tags: ["custom"],
        content: `<h1>${draftTitle}</h1><p>Add your reusable starter content here.</p>`
      },
      ...customTemplates
    ]);
  };

  return (
    <div className="templates-page">
      <section className="page-intro">
        <div>
          <span className="eyebrow"><Star size={14} /> Advanced template system</span>
          <h1>Professional templates for writers, teams, developers, marketers, and educators.</h1>
          <p>Search, filter, favorite, preview, create custom templates, and inject structured content into the editor.</p>
        </div>
      </section>
      <Card className="template-toolbar">
        <label><Search size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search templates..." /></label>
        <Select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="all">All categories</option>
          <option value="writing">Writing</option>
          <option value="business">Business</option>
          <option value="developer">Developer</option>
          <option value="marketing">Marketing</option>
          <option value="education">Education</option>
          <option value="team">Team</option>
        </Select>
        <div className="template-builder">
          <input value={draftTitle} onChange={(event) => setDraftTitle(event.target.value)} />
          <Button onClick={saveCustom}><Plus size={15} /> Save custom</Button>
        </div>
      </Card>
      <div className="template-gallery-grid">
        {visible.map((template) => (
          <Card key={template.id} className="template-card-rich">
            <button className="favorite-button" onClick={() => setFavorites(favorites.includes(template.id) ? favorites.filter((id) => id !== template.id) : [...favorites, template.id])}>
              <Star size={15} fill={favorites.includes(template.id) ? "currentColor" : "none"} />
            </button>
            <span className="template-badge">{template.category}</span>
            <h3>{template.title}</h3>
            <p>{template.description}</p>
            <small>{templateToPreview(template)}</small>
            <div className="template-meta"><span>{template.useCase}</span><span>{template.difficulty}</span><span>{template.estimatedMinutes} min</span></div>
            <div className="template-actions"><Button onClick={() => onUse(template.content)}>Use template</Button><Button onClick={() => navigator.clipboard?.writeText(template.content)}>Copy HTML</Button></div>
          </Card>
        ))}
      </div>
    </div>
  );
}
