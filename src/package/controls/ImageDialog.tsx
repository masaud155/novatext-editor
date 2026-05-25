import { useRef, useState } from "react";
import type { Editor } from "@tiptap/react";
import { ImagePlus, Upload } from "lucide-react";

interface ImageDialogProps {
  editor: Editor | null;
  onImageUpload?: (file: File) => Promise<string>;
}

export function ImageDialog({ editor, onImageUpload }: ImageDialogProps) {
  const [url, setUrl] = useState("");
  const [alt, setAlt] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const insert = (src: string) => {
    if (!src.trim()) return;
    editor?.chain().focus().setImage({ src, alt }).run();
    setUrl("");
    setAlt("");
  };

  const upload = async (file?: File) => {
    if (!file || !onImageUpload) return;
    try {
      insert(await onImageUpload(file));
    } catch {
      setError("Image upload failed.");
    }
  };

  return (
    <div className="nt-inline-form nt-image-form">
      <ImagePlus size={15} />
      <input value={url} onChange={(event) => setUrl(event.target.value)} placeholder="Image URL" aria-label="Image URL" />
      <input value={alt} onChange={(event) => setAlt(event.target.value)} placeholder="Alt text" aria-label="Image alt text" />
      <button type="button" onClick={() => insert(url)}>Insert</button>
      {onImageUpload ? (
        <>
          <input ref={inputRef} hidden type="file" accept="image/*" onChange={(event) => upload(event.target.files?.[0])} />
          <button type="button" aria-label="Upload image" onClick={() => inputRef.current?.click()}>
            <Upload size={14} />
          </button>
        </>
      ) : null}
      {error ? <span className="nt-form-error">{error}</span> : null}
    </div>
  );
}
