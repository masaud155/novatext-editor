import { themeTokenMap, type ThemeName, type ThemeTokens } from "./themeTokens";

export function resolveThemeTokens(theme: ThemeName = "light", overrides?: Partial<ThemeTokens>, accentColor?: string) {
  const normalizedTheme = theme === "system" ? "light" : theme;
  return {
    ...themeTokenMap[normalizedTheme],
    ...overrides,
    ...(accentColor ? { accent: accentColor } : {})
  };
}

export function themeStyle(tokens: ThemeTokens) {
  return {
    "--nt-accent": tokens.accent,
    "--nt-bg": tokens.background,
    "--nt-surface": tokens.surface,
    "--nt-surface-muted": tokens.surfaceMuted,
    "--nt-border": tokens.border,
    "--nt-text": tokens.text,
    "--nt-muted": tokens.mutedText,
    "--nt-foreground": tokens.foreground,
    "--nt-toolbar-bg": tokens.toolbarBackground,
    "--nt-editor-bg": tokens.editorBackground,
    "--nt-popover-bg": tokens.popoverBackground,
    "--nt-heading-font": tokens.headingFont,
    "--nt-radius": tokens.radius,
    "--nt-font": tokens.fontFamily,
    "--nt-shadow": tokens.shadow
  } as React.CSSProperties;
}
