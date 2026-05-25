export type ThemeName = "light" | "dark" | "system" | "minimal" | "glass" | "docs" | "notion" | "medium" | "editorial" | "compact";

export interface ThemeTokens {
  accent: string;
  background: string;
  surface: string;
  surfaceMuted: string;
  border: string;
  text: string;
  mutedText: string;
  foreground: string;
  muted: string;
  toolbarBackground: string;
  editorBackground: string;
  popoverBackground: string;
  headingFont: string;
  radius: string;
  fontFamily: string;
  shadow: string;
}

export const themeTokenMap: Record<Exclude<ThemeName, "system">, ThemeTokens> = {
  light: {
    accent: "#2563eb",
    background: "#f8fafc",
    surface: "#ffffff",
    surfaceMuted: "#f1f5f9",
    border: "#dbe3ef",
    text: "#0f172a",
    mutedText: "#64748b",
    foreground: "#0f172a",
    muted: "#64748b",
    toolbarBackground: "#ffffff",
    editorBackground: "#ffffff",
    popoverBackground: "#ffffff",
    headingFont: "Inter, ui-sans-serif, system-ui, sans-serif",
    radius: "14px",
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
    shadow: "0 18px 60px rgba(15, 23, 42, 0.10)"
  },
  dark: {
    accent: "#38bdf8",
    background: "#111827",
    surface: "#172033",
    surfaceMuted: "#202a3e",
    border: "#334155",
    text: "#f8fafc",
    mutedText: "#94a3b8",
    foreground: "#f8fafc",
    muted: "#94a3b8",
    toolbarBackground: "#111827",
    editorBackground: "#172033",
    popoverBackground: "#172033",
    headingFont: "Inter, ui-sans-serif, system-ui, sans-serif",
    radius: "14px",
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
    shadow: "0 24px 80px rgba(0, 0, 0, 0.34)"
  },
  minimal: {
    accent: "#111827",
    background: "#ffffff",
    surface: "#ffffff",
    surfaceMuted: "#f7f7f8",
    border: "#e5e7eb",
    text: "#111827",
    mutedText: "#6b7280",
    foreground: "#111827",
    muted: "#6b7280",
    toolbarBackground: "#ffffff",
    editorBackground: "#ffffff",
    popoverBackground: "#ffffff",
    headingFont: "Inter, ui-sans-serif, system-ui, sans-serif",
    radius: "8px",
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
    shadow: "none"
  },
  glass: {
    accent: "#0891b2",
    background: "#eef8fb",
    surface: "rgba(255, 255, 255, 0.72)",
    surfaceMuted: "rgba(236, 254, 255, 0.72)",
    border: "rgba(14, 116, 144, 0.18)",
    text: "#0f172a",
    mutedText: "#46616e",
    foreground: "#0f172a",
    muted: "#46616e",
    toolbarBackground: "rgba(255, 255, 255, 0.72)",
    editorBackground: "rgba(255, 255, 255, 0.72)",
    popoverBackground: "rgba(255, 255, 255, 0.88)",
    headingFont: "Inter, ui-sans-serif, system-ui, sans-serif",
    radius: "18px",
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
    shadow: "0 22px 70px rgba(8, 145, 178, 0.18)"
  },
  docs: {
    accent: "#1a73e8",
    background: "#f8fafd",
    surface: "#ffffff",
    surfaceMuted: "#eef3fb",
    border: "#d7deea",
    text: "#202124",
    mutedText: "#5f6368",
    foreground: "#202124",
    muted: "#5f6368",
    toolbarBackground: "#ffffff",
    editorBackground: "#ffffff",
    popoverBackground: "#ffffff",
    headingFont: "Inter, Arial, sans-serif",
    radius: "10px",
    fontFamily: "Inter, Arial, sans-serif",
    shadow: "0 12px 36px rgba(60, 64, 67, 0.14)"
  },
  notion: {
    accent: "#2f6f64",
    background: "#fbfbfa",
    surface: "#ffffff",
    surfaceMuted: "#f1f1ef",
    border: "#e4e3df",
    text: "#2f3437",
    mutedText: "#787774",
    foreground: "#2f3437",
    muted: "#787774",
    toolbarBackground: "#fbfbfa",
    editorBackground: "#ffffff",
    popoverBackground: "#ffffff",
    headingFont: "Inter, ui-sans-serif, system-ui, sans-serif",
    radius: "8px",
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
    shadow: "0 16px 44px rgba(55, 53, 47, 0.10)"
  },
  medium: {
    accent: "#111827",
    background: "#fffdf8",
    surface: "#ffffff",
    surfaceMuted: "#f6f3ea",
    border: "#e7e2d4",
    text: "#1f2937",
    mutedText: "#6b7280",
    foreground: "#1f2937",
    muted: "#6b7280",
    toolbarBackground: "#ffffff",
    editorBackground: "#fffdf8",
    popoverBackground: "#ffffff",
    headingFont: "Georgia, ui-serif, serif",
    radius: "12px",
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
    shadow: "0 18px 54px rgba(31, 41, 55, 0.09)"
  },
  editorial: {
    accent: "#be123c",
    background: "#f8fafc",
    surface: "#ffffff",
    surfaceMuted: "#f1f5f9",
    border: "#dbe3ef",
    text: "#111827",
    mutedText: "#64748b",
    foreground: "#111827",
    muted: "#64748b",
    toolbarBackground: "#ffffff",
    editorBackground: "#ffffff",
    popoverBackground: "#ffffff",
    headingFont: "Georgia, ui-serif, serif",
    radius: "16px",
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
    shadow: "0 22px 70px rgba(190, 18, 60, 0.10)"
  },
  compact: {
    accent: "#0f766e",
    background: "#f8fafc",
    surface: "#ffffff",
    surfaceMuted: "#eef2f7",
    border: "#d8e0ec",
    text: "#0f172a",
    mutedText: "#64748b",
    foreground: "#0f172a",
    muted: "#64748b",
    toolbarBackground: "#f8fafc",
    editorBackground: "#ffffff",
    popoverBackground: "#ffffff",
    headingFont: "Inter, ui-sans-serif, system-ui, sans-serif",
    radius: "8px",
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
    shadow: "0 10px 30px rgba(15, 23, 42, 0.08)"
  }
};
