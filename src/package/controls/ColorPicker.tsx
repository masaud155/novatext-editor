import { useEffect, useRef, useState } from "react";
import { Check, Palette, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ToolbarButton } from "../toolbars/ToolbarButton";

const COLORS = ["#111827", "#ef4444", "#f97316", "#eab308", "#22c55e", "#06b6d4", "#2563eb", "#7c3aed", "#db2777", "#f8fafc"];

interface ColorPickerProps {
  label: string;
  value?: string;
  onChange: (color?: string) => void;
}

export function ColorPicker({ label, value, onChange }: ColorPickerProps) {
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(value ?? "#2563eb");
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handle = (event: MouseEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent && event.key === "Escape") setOpen(false);
      if (event instanceof MouseEvent && popoverRef.current && !popoverRef.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handle);
    document.addEventListener("keydown", handle);
    return () => {
      document.removeEventListener("mousedown", handle);
      document.removeEventListener("keydown", handle);
    };
  }, [open]);

  return (
    <div className="nt-popover-wrap" ref={popoverRef}>
      <ToolbarButton icon={<Palette size={16} />} label={label} active={open} onClick={() => setOpen((next) => !next)} />
      <AnimatePresence>
        {open && (
          <motion.div className="nt-color-popover" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }}>
            <div className="nt-popover-title">
              <span>{label}</span>
              <button type="button" aria-label="Close color picker" onClick={() => setOpen(false)}>
                <X size={14} />
              </button>
            </div>
            <button className="nt-color-none" type="button" onClick={() => onChange(undefined)}>
              None
            </button>
            <div className="nt-color-grid">
              {COLORS.map((color) => (
                <button
                  key={color}
                  type="button"
                  className="nt-color-swatch"
                  style={{ background: color }}
                  aria-label={`Use ${color}`}
                  onClick={() => onChange(color)}
                >
                  {value === color ? <Check size={13} /> : null}
                </button>
              ))}
            </div>
            <label className="nt-color-custom">
              Custom
              <input
                type="color"
                value={custom}
                onChange={(event) => {
                  setCustom(event.target.value);
                  onChange(event.target.value);
                }}
              />
            </label>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
