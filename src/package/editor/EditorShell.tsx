import type { PropsWithChildren } from "react";
import { clsx } from "clsx";

export function EditorShell({ children, className, style }: PropsWithChildren<{ className?: string; style?: React.CSSProperties }>) {
  return (
    <section className={clsx("nt-editor-shell", className)} style={style}>
      {children}
    </section>
  );
}
