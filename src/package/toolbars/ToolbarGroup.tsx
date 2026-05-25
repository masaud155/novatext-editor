import type { PropsWithChildren } from "react";

export function ToolbarGroup({ children }: PropsWithChildren) {
  return (
    <div className="nt-toolbar-group" role="group">
      {children}
    </div>
  );
}
