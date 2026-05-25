import { useRef } from "react";
import { Command, FileText, Sparkles } from "lucide-react";
import { NovaTextEditor, type NovaTextEditorHandle } from "../../package";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { SettingsPanel } from "../components/SettingsPanel";
import { TemplateGallery } from "../components/TemplateGallery";
import type { DemoSettings } from "../hooks/useDemoSettings";

export function EditorPlayground({ content, setContent, settings, setSettings, openTemplates }: { content: string; setContent: (value: string) => void; settings: DemoSettings; setSettings: (settings: DemoSettings) => void; openTemplates: () => void }) {
  const editorRef = useRef<NovaTextEditorHandle>(null);

  return (
    <div className="playground-page">
      <section className="page-intro">
        <div>
          <span className="eyebrow"><Sparkles size={14} /> Premium React editor library</span>
          <h1>Write, format, template, and export from one polished editor surface.</h1>
          <p>NovaText now behaves like a production editor package: configurable canvas modes, command palette, premium toolbars, templates, exports, and theme tokens.</p>
        </div>
        <div className="hero-actions">
          <Button onClick={() => editorRef.current?.focus()}><Command size={15} /> Focus</Button>
          <Button onClick={openTemplates}><FileText size={15} /> Templates</Button>
          <Button onClick={() => navigator.clipboard?.writeText(String(editorRef.current?.exportContent("markdown") ?? ""))}>Copy MD</Button>
        </div>
      </section>

      <div className="playground-grid">
        <div className="editor-stage">
          <NovaTextEditor
            ref={editorRef}
            value={content}
            onChange={setContent}
            placeholder="Type / for commands or Cmd/Ctrl+K for the command palette..."
            toolbarMode={settings.toolbarMode}
            toolbarDensity={settings.toolbarDensity}
            canvasMode={settings.canvasMode}
            theme={settings.theme}
            accentColor={settings.accentColor}
            outputFormat={settings.outputFormat}
            bubbleToolbar={settings.bubbleToolbar}
            floatingToolbar={settings.floatingToolbar}
            slashCommands={settings.slashCommands}
            statusBar={settings.statusBar}
            commandPalette
            minHeight={620}
            onSave={({ html }) => setContent(html)}
            onImageUpload={async (file) => URL.createObjectURL(file)}
          />
        </div>
        <SettingsPanel settings={settings} setSettings={setSettings} />
      </div>

      <Card className="premium-strip">
        <strong>Canvas modes</strong>
        <span>Clean</span>
        <span>Document</span>
        <span>Medium</span>
        <span>Notion</span>
        <span>CMS</span>
        <span>Compact</span>
      </Card>

      <TemplateGallery onUse={setContent} compact />
    </div>
  );
}
