import { CheckCircle2, Command, FileOutput, Image, Palette, Table2, Wand2 } from "lucide-react";
import { Card } from "../../components/ui/card";

const features = [
  ["Toolbar system", "Classic, ribbon, minimal, floating, density controls, custom items, active states.", Command],
  ["Slash commands", "Grouped Notion-style command menu with keyboard navigation and placeholders.", Wand2],
  ["Image support", "URL insert, upload callback, alt text, alignment hooks, contextual image actions.", Image],
  ["Tables", "Insert, row/column actions, headers, style-ready wrappers, dashboard-friendly rendering.", Table2],
  ["Exports", "HTML, Markdown, JSON, plain text, downloads, print, reusable utilities.", FileOutput],
  ["Themes", "Docs, Notion, Medium, Editorial, Dark, Glass, Compact, and custom tokens.", Palette]
];

export function FeatureShowcasePage() {
  return (
    <div className="features-page">
      <section className="page-intro">
        <div>
          <span className="eyebrow"><CheckCircle2 size={14} /> Feature showcase</span>
          <h1>A richer editor package surface, not just a demo.</h1>
          <p>Every feature is designed to be reusable from `src/package` and showcased through the demo app.</p>
        </div>
      </section>
      <div className="feature-grid-rich">
        {features.map(([title, description, Icon]) => (
          <Card key={title as string} className="feature-card-rich">
            <Icon size={22} />
            <h3>{title as string}</h3>
            <p>{description as string}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
