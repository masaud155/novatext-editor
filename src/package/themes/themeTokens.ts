export type ThemeName = "light" | "dark" | "system" | "minimal" | "glass" | "docs" | "notion";

export interface ThemeTokens {
  accent: string;
  background: string;
  surface: string;
  surfaceMuted: string;
  border: string;
  text: string;
  mutedText: string;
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
    radius: "8px",
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
    shadow: "0 16px 44px rgba(55, 53, 47, 0.10)"
  }
};
