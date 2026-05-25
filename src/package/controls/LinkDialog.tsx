import { useState } from "react";
import type { Editor } from "@tiptap/react";
import { Link2, Unlink } from "lucide-react";
import { isValidUrl } from "../utils/htmlUtils";

export function LinkDialog({ editor }: { editor: Editor | null }) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  const apply = () => {
    if (!editor) return;
    if (!isValidUrl(url)) {
      setError("Enter a valid URL.");
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
    setError("");
  };

  return (
    <div className="nt-inline-form">
      <Link2 size={15} />
      <input value={url} onChange={(event) => setUrl(event.target.value)} placeholder="https://example.com" aria-label="Link URL" />
      <button type="button" onClick={apply}>Apply</button>
      <button type="button" aria-label="Remove link" onClick={() => editor?.chain().focus().unsetLink().run()}>
        <Unlink size={14} />
      </button>
      {error ? <span className="nt-form-error">{error}</span> : null}
    </div>
  );
}
