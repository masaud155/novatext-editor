import { Github, Package, Sparkles } from "lucide-react";
import { Button } from "../../components/ui/button";

export function DemoTopbar({ page, setPage }: { page: string; setPage: (page: string) => void }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200/80 bg-white/86 px-5 backdrop-blur">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-md bg-cyan-700 text-white">
          <Sparkles size={18} />
        </div>
        <div>
          <strong className="block leading-5">NovaText Editor</strong>
          <span className="text-xs text-slate-500">@novatext/react-editor</span>
        </div>
      </div>
      <nav className="hidden items-center gap-2 md:flex">
        {["editor", "templates", "examples", "features", "docs"].map((item) => (
          <Button key={item} className={page === item ? "border-cyan-700 text-cyan-800" : ""} onClick={() => setPage(item)}>
            {item}
          </Button>
        ))}
      </nav>
      <div className="flex items-center gap-2">
        <Button><Package size={15} /> Package-ready</Button>
        <Button><Github size={15} /> OSS</Button>
      </div>
    </header>
  );
}
