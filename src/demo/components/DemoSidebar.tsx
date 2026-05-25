import { BookOpen, FileText, Keyboard, Layers, Palette, Sparkles, Wand2 } from "lucide-react";
import { clsx } from "clsx";

const items = [
  { label: "Playground", page: "editor", Icon: FileText },
  { label: "Templates", page: "templates", Icon: Sparkles },
  { label: "Examples", page: "examples", Icon: Layers },
  { label: "Features", page: "features", Icon: Wand2 },
  { label: "Themes", page: "themes", Icon: Palette },
  { label: "Accessibility", page: "accessibility", Icon: Keyboard },
  { label: "Package docs", page: "docs", Icon: BookOpen }
] as const;

export function DemoSidebar({ page, setPage }: { page: string; setPage: (page: string) => void }) {
  return (
    <aside className="demo-sidebar demo-panel border-r bg-white/62 p-4">
      <div className="mb-5 px-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Showcase</div>
      <div className="grid gap-1">
        {items.map(({ label, page: targetPage, Icon }) => (
          <button
            key={label}
            type="button"
            className={clsx(
              "flex items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700",
              page === targetPage ? "bg-white font-semibold text-cyan-800 shadow-sm" : "text-slate-700"
            )}
            aria-current={page === targetPage ? "page" : undefined}
            onClick={() => setPage(targetPage)}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </div>
    </aside>
  );
}
