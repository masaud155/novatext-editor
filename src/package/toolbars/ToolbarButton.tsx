import type { ButtonHTMLAttributes, ReactNode } from "react";
import { clsx } from "clsx";

interface ToolbarButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  label: string;
  active?: boolean;
}

export function ToolbarButton({ icon, label, active, className, ...props }: ToolbarButtonProps) {
  return (
    <button
      type="button"
      className={clsx("nt-toolbar-button", active && "is-active", className)}
      aria-label={label}
      title={label}
      aria-pressed={active}
      {...props}
    >
      {icon}
    </button>
  );
}
