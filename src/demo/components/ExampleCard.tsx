import { NovaTextEditor, type NovaTextEditorProps } from "../../package";
import { Card } from "../../components/ui/card";
import { CodePreview } from "./CodePreview";

interface ExampleCardProps {
  title: string;
  description: string;
  code: string;
  editorProps: NovaTextEditorProps;
}

export function ExampleCard({ title, description, code, editorProps }: ExampleCardProps) {
  return (
    <Card className="example-card">
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <NovaTextEditor minHeight={180} statusBar={false} {...editorProps} />
      <CodePreview code={code} />
    </Card>
  );
}
