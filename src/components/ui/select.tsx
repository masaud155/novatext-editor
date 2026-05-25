import type { SelectHTMLAttributes } from "react";
import { clsx } from "clsx";

export function Select({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={clsx("h-9 rounded-md border border-slate-200 bg-white px-3 text-sm shadow-sm focus:outline-cyan-600", className)} {...props} />;
}
