const shortcuts = [
  ["Cmd/Ctrl + B", "Bold"],
  ["Cmd/Ctrl + I", "Italic"],
  ["Cmd/Ctrl + U", "Underline"],
  ["Cmd/Ctrl + K", "Link"],
  ["Cmd/Ctrl + S", "Save"],
  ["Cmd/Ctrl + Alt + 1", "Heading 1"],
  ["Escape", "Close menus"]
];

export function ShortcutsDialog() {
  return (
    <details className="nt-shortcuts">
      <summary>Shortcuts</summary>
      <div>
        {shortcuts.map(([key, label]) => (
          <p key={key}>
            <kbd>{key}</kbd>
            <span>{label}</span>
          </p>
        ))}
      </div>
    </details>
  );
}
