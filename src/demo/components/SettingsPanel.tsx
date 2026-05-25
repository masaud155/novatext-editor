import { SlidersHorizontal } from "lucide-react";
import { Select } from "../../components/ui/select";
import type { DemoSettings } from "../hooks/useDemoSettings";

interface SettingsPanelProps {
  settings: DemoSettings;
  setSettings: (settings: DemoSettings) => void;
}

export function SettingsPanel({ settings, setSettings }: SettingsPanelProps) {
  const patch = <K extends keyof DemoSettings>(key: K, value: DemoSettings[K]) => setSettings({ ...settings, [key]: value });

  return (
    <aside className="settings-panel">
      <div className="settings-title">
        <SlidersHorizontal size={17} />
        <div>
          <strong>Editor settings</strong>
          <span>Live package props</span>
        </div>
      </div>
      <div className="settings-grid">
        <label>Theme<Select value={settings.theme} onChange={(event) => patch("theme", event.target.value as DemoSettings["theme"])}><option>docs</option><option>light</option><option>dark</option><option>notion</option><option>medium</option><option>editorial</option><option>glass</option><option>compact</option></Select></label>
        <label>Canvas<Select value={settings.canvasMode} onChange={(event) => patch("canvasMode", event.target.value as DemoSettings["canvasMode"])}><option>clean</option><option>document</option><option>medium</option><option>notion</option><option>cms</option><option>compact</option></Select></label>
        <label>Toolbar<Select value={settings.toolbarMode} onChange={(event) => patch("toolbarMode", event.target.value as DemoSettings["toolbarMode"])}><option>classic</option><option>ribbon</option><option>minimal</option><option>floating</option><option>none</option></Select></label>
        <label>Density<Select value={settings.toolbarDensity} onChange={(event) => patch("toolbarDensity", event.target.value as DemoSettings["toolbarDensity"])}><option>comfortable</option><option>compact</option><option>minimal</option></Select></label>
        <label>Output<Select value={settings.outputFormat} onChange={(event) => patch("outputFormat", event.target.value as DemoSettings["outputFormat"])}><option>html</option><option>markdown</option><option>text</option><option>json</option></Select></label>
        <label>Accent<input type="color" value={settings.accentColor} onChange={(event) => patch("accentColor", event.target.value)} /></label>
      </div>
      <div className="settings-toggles">
        {[
          ["slashCommands", "Slash menu"],
          ["bubbleToolbar", "Bubble toolbar"],
          ["floatingToolbar", "Floating insert"],
          ["statusBar", "Status bar"],
          ["autosave", "Demo autosave"]
        ].map(([key, label]) => (
          <label key={key}>
            <span>{label}</span>
            <input type="checkbox" checked={Boolean(settings[key as keyof DemoSettings])} onChange={(event) => patch(key as keyof DemoSettings, event.target.checked as never)} />
          </label>
        ))}
      </div>
    </aside>
  );
}
