import { useEffect, useRef, useState } from "react";
import { Check, Palette, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ToolbarButton } from "../toolbars/ToolbarButton";

const COLOR_GROUPS = [
  { label: "Neutral", colors: ["#111827", "#374151", "#6b7280", "#d1d5db", "#f8fafc"] },
  { label: "Bright", colors: ["#ef4444", "#f97316", "#eab308", "#22c55e", "#06b6d4", "#2563eb", "#7c3aed", "#db2777"] },
  { label: "Soft", colors: ["#fee2e2", "#ffedd5", "#fef3c7", "#dcfce7", "#cffafe", "#dbeafe", "#ede9fe", "#fce7f3"] },
  { label: "Dark", colors: ["#7f1d1d", "#7c2d12", "#713f12", "#14532d", "#164e63", "#1e3a8a", "#4c1d95", "#831843"] }
];
const BRAND_COLORS = ["#2563eb", "#0891b2", "#0f766e", "#be123c"];

interface ColorPickerProps {
  label: string;
  value?: string;
  onChange: (color?: string) => void;
}

export function ColorPicker({ label, value, onChange }: ColorPickerProps) {
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(value ?? "#2563eb");
  const [recent, setRecent] = useState<string[]>([]);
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
              <i style={{ background: value ?? "transparent" }} aria-label="Current color" />
              <button type="button" aria-label="Close color picker" onClick={() => setOpen(false)}>
                <X size={14} />
              </button>
            </div>
            <button className="nt-color-none" type="button" onClick={() => onChange(undefined)}>
              None
            </button>
            {[{ label: "Brand", colors: BRAND_COLORS }, ...(recent.length ? [{ label: "Recent", colors: recent }] : []), ...COLOR_GROUPS].map((group) => (
              <div key={group.label} className="nt-color-section">
                <strong>{group.label}</strong>
                <div className="nt-color-grid">
                  {group.colors.map((color) => (
                    <button
                      key={`${group.label}-${color}`}
                      type="button"
                      className="nt-color-swatch"
                      style={{ background: color }}
                      aria-label={`Use ${color}`}
                      onClick={() => {
                        setRecent((items) => [color, ...items.filter((item) => item !== color)].slice(0, 6));
                        onChange(color);
                      }}
                    >
                      {value === color ? <Check size={13} /> : null}
                    </button>
                  ))}
                </div>
              </div>
            ))}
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
