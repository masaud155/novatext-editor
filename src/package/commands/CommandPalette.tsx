import { useEffect, useMemo, useState } from "react";
import type { Editor } from "@tiptap/react";
import { Command, Search } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { getCommandRegistry, type NovaCommand } from "./commandRegistry";

interface CommandPaletteProps {
  editor: Editor | null;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  actions?: Parameters<typeof getCommandRegistry>[0];
}

export function CommandPalette({ editor, open: controlledOpen, onOpenChange, actions }: CommandPaletteProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const open = controlledOpen ?? internalOpen;
  const setOpen = (next: boolean) => {
    setInternalOpen(next);
    onOpenChange?.(next);
  };
  const commands = useMemo(() => getCommandRegistry(actions), [actions]);
  const filtered = commands.filter((command) => `${command.title} ${command.description} ${command.category}`.toLowerCase().includes(query.toLowerCase()));
  const grouped = filtered.reduce<Record<string, NovaCommand[]>>((acc, command) => {
    acc[command.category] = [...(acc[command.category] ?? []), command];
    return acc;
  }, {});

  useEffect(() => {
    const handle = (event: KeyboardEvent) => {
      const mod = event.metaKey || event.ctrlKey;
      if (mod && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(!open);
      }
      if (!open) return;
      if (event.key === "Escape") setOpen(false);
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setSelected((index) => Math.min(index + 1, filtered.length - 1));
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        setSelected((index) => Math.max(index - 1, 0));
      }
      if (event.key === "Enter" && filtered[selected]) {
        event.preventDefault();
        filtered[selected].run(editor);
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [editor, filtered, open, selected]);

  useEffect(() => setSelected(0), [query]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div className="nt-command-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="nt-command-palette" initial={{ opacity: 0, y: 18, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }}>
            <div className="nt-command-search">
              <Search size={18} />
              <input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search commands..." aria-label="Search commands" />
              <kbd>⌘K</kbd>
            </div>
            <div className="nt-command-list">
              {filtered.length === 0 ? <div className="nt-command-empty">No commands found.</div> : null}
              {Object.entries(grouped).map(([category, items]) => (
                <div key={category} className="nt-command-group">
                  <div className="nt-command-category">{category}</div>
                  {items.map((command) => {
                    const flatIndex = filtered.findIndex((item) => item.id === command.id);
                    return (
                      <button
                        key={command.id}
                        type="button"
                        className={flatIndex === selected ? "is-selected" : ""}
                        onClick={() => {
                          command.run(editor);
                          setOpen(false);
                        }}
                      >
                        <span className="nt-command-icon">{command.icon ?? <Command size={16} />}</span>
                        <span>
                          <strong>{command.title}</strong>
                          <small>{command.description}</small>
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
