export type ThemeName =
  | "default"
  | "floral"
  | "forest"
  | "minimal"
  | "ocean"
  | "sunset"
  | "cleangirl"
  | "soft"
  | "fruit"
  | "candy"
  | "christmas"
  | "summer"
  | "autumn";

export type ThemeVariant = "floral" | "forest" | "standard";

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
  variant: ThemeVariant;
};

const make = (
  primary: string,
  accent: string,
  bg: string,
  secBg: string,
  dark: string,
  variant: ThemeVariant = "standard",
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
  variant,
});

const themes: Record<ThemeName, Palette> = {
  default: make("#4f46e5", "#818cf8", "#f8fafc", "#eef2ff", "#0f172a"),

  floral: {
    text: "#3d0f2c",
    tint: "#e879a0",
    background: "#fdf0f8",
    foreground: "#3d0f2c",
    card: "#fff5f9",
    cardForeground: "#3d0f2c",
    primary: "#e879a0",
    primaryForeground: "#ffffff",
    secondary: "#fce7f3",
    secondaryForeground: "#be185d",
    muted: "#fce7f3",
    mutedForeground: "#be185d",
    accent: "#c084fc",
    accentForeground: "#ffffff",
    destructive: "#ef4444",
    destructiveForeground: "#ffffff",
    success: "#86efac",
    successForeground: "#14532d",
    warning: "#fb923c",
    warningForeground: "#ffffff",
    border: "#fbcfe8",
    input: "#fce7f3",
    variant: "floral",
  },

  forest: {
    text: "#d4f0e4",
    tint: "#22c55e",
    background: "#0a1a0f",
    foreground: "#d4f0e4",
    card: "#112015",
    cardForeground: "#d4f0e4",
    primary: "#22c55e",
    primaryForeground: "#0a1a0f",
    secondary: "#1a3020",
    secondaryForeground: "#86efac",
    muted: "#1a3020",
    mutedForeground: "#5fad7a",
    accent: "#4ade80",
    accentForeground: "#0a1a0f",
    destructive: "#f87171",
    destructiveForeground: "#0a1a0f",
    success: "#4ade80",
    successForeground: "#0a1a0f",
    warning: "#fbbf24",
    warningForeground: "#0a1a0f",
    border: "#1e3a25",
    input: "#1a3020",
    variant: "forest",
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
    variant: "standard",
  },

  ocean: make("#0284c7", "#38bdf8", "#f0f9ff", "#e0f2fe", "#0c4a6e"),
  sunset: make("#ea580c", "#fb923c", "#fff7ed", "#ffedd5", "#7c2d12"),
  cleangirl: make("#b45309", "#fbbf24", "#fefce8", "#fef9c3", "#713f12"),
  soft: make("#7c3aed", "#a78bfa", "#faf5ff", "#ede9fe", "#3b0764"),
  fruit: make("#dc2626", "#fb7185", "#fff1f2", "#ffe4e6", "#7f1d1d"),
  candy: {
    ...make("#ec4899", "#f0abfc", "#fdf4ff", "#fae8ff", "#500724"),
    mutedForeground: "#a21caf",
    variant: "standard",
  },
  christmas: {
    ...make("#dc2626", "#4ade80", "#fef2f2", "#fee2e2", "#450a0a"),
    accent: "#16a34a",
    accentForeground: "#ffffff",
    variant: "standard",
  },
  summer: make("#ca8a04", "#fbbf24", "#fffbeb", "#fef3c7", "#78350f"),
  autumn: make("#92400e", "#d97706", "#fffbeb", "#fef3c7", "#451a03"),
};

export const THEME_RADII: Record<ThemeName, number> = {
  default: 14,
  floral: 22,
  forest: 12,
  minimal: 8,
  ocean: 14,
  sunset: 14,
  cleangirl: 16,
  soft: 18,
  fruit: 14,
  candy: 20,
  christmas: 14,
  summer: 14,
  autumn: 14,
};

const colors = {
  themes,
  light: themes.default,
  radius: 14,
};

export default colors;
