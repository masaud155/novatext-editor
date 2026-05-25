import { useState } from "react";
import { Copy } from "lucide-react";

export function CodePreview({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="code-preview">
      <button
        type="button"
        onClick={() => {
          navigator.clipboard?.writeText(code);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1200);
        }}
      >
        <Copy size={14} /> {copied ? "Copied" : "Copy"}
      </button>
      <pre><code>{code}</code></pre>
    </div>
  );
}
