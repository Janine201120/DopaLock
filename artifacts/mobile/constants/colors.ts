export type ThemeName =
  | "default"
  | "floral"
  | "minimal"
  | "forest"
  | "ocean"
  | "sunset"
  | "cleangirl"
  | "soft"
  | "fruit"
  | "candy"
  | "christmas"
  | "summer"
  | "autumn";

type Palette = {
  text: string;
  tint: string;
  background: string;
  foreground: string;
  card: string;
  cardForeground: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  muted: string;
  mutedForeground: string;
  accent: string;
  accentForeground: string;
  destructive: string;
  destructiveForeground: string;
  success: string;
  successForeground: string;
  warning: string;
  warningForeground: string;
  border: string;
  input: string;
};

const make = (
  primary: string,
  accent: string,
  bg: string,
  secBg: string,
  dark: string,
): Palette => ({
  text: dark,
  tint: primary,
  background: bg,
  foreground: dark,
  card: "#ffffff",
  cardForeground: dark,
  primary,
  primaryForeground: "#ffffff",
  secondary: secBg,
  secondaryForeground: dark,
  muted: secBg,
  mutedForeground: "#64748b",
  accent,
  accentForeground: "#ffffff",
  destructive: "#ef4444",
  destructiveForeground: "#ffffff",
  success: "#22c55e",
  successForeground: "#ffffff",
  warning: "#f59e0b",
  warningForeground: "#ffffff",
  border: secBg,
  input: secBg,
});

const themes: Record<ThemeName, Palette> = {
  default: make("#4f46e5", "#818cf8", "#f8fafc", "#eef2ff", "#0f172a"),
  floral: {
    ...make("#e879a0", "#c084fc", "#fef6f9", "#fce7f3", "#3b1a34"),
    mutedForeground: "#be185d",
    border: "#fce7f3",
    input: "#fce7f3",
  },
  minimal: {
    text: "#fafafa",
    tint: "#e4e4e7",
    background: "#09090b",
    foreground: "#fafafa",
    card: "#18181b",
    cardForeground: "#fafafa",
    primary: "#e4e4e7",
    primaryForeground: "#09090b",
    secondary: "#27272a",
    secondaryForeground: "#a1a1aa",
    muted: "#27272a",
    mutedForeground: "#71717a",
    accent: "#3f3f46",
    accentForeground: "#fafafa",
    destructive: "#ef4444",
    destructiveForeground: "#fafafa",
    success: "#4ade80",
    successForeground: "#09090b",
    warning: "#fbbf24",
    warningForeground: "#09090b",
    border: "#27272a",
    input: "#27272a",
  },
  forest: make("#16a34a", "#4ade80", "#f0fdf4", "#dcfce7", "#14532d"),
  ocean: make("#0284c7", "#38bdf8", "#f0f9ff", "#e0f2fe", "#0c4a6e"),
  sunset: make("#ea580c", "#fb923c", "#fff7ed", "#ffedd5", "#7c2d12"),
  cleangirl: make("#b45309", "#fbbf24", "#fefce8", "#fef9c3", "#713f12"),
  soft: make("#7c3aed", "#a78bfa", "#faf5ff", "#ede9fe", "#3b0764"),
  fruit: make("#dc2626", "#fb7185", "#fff1f2", "#ffe4e6", "#7f1d1d"),
  candy: {
    ...make("#ec4899", "#f0abfc", "#fdf4ff", "#fae8ff", "#500724"),
    mutedForeground: "#a21caf",
  },
  christmas: {
    ...make("#dc2626", "#4ade80", "#fef2f2", "#fee2e2", "#450a0a"),
    accent: "#16a34a",
    accentForeground: "#ffffff",
  },
  summer: make("#ca8a04", "#fbbf24", "#fffbeb", "#fef3c7", "#78350f"),
  autumn: make("#92400e", "#d97706", "#fffbeb", "#fef3c7", "#451a03"),
};

const colors = {
  themes,
  light: themes.default,
  radius: 14,
};

export default colors;
