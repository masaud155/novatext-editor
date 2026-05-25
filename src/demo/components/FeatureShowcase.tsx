import { CheckCircle2 } from "lucide-react";

const features = ["Tiptap engine", "Slash commands", "Bubble toolbar", "Ribbon toolbar", "Theme tokens", "Image upload API", "Table controls", "Exports", "Next.js docs", "Plugin contract"];

export function FeatureShowcase() {
  return (
    <div className="grid gap-2 md:grid-cols-2 xl:grid-cols-5">
      {features.map((feature) => (
        <div key={feature} className="flex items-center gap-2 rounded-md border border-slate-200 bg-white/78 px-3 py-2 text-sm">
          <CheckCircle2 size={15} className="text-cyan-700" />
          {feature}
        </div>
      ))}
    </div>
  );
}
