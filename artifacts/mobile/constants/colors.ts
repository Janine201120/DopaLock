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

  // Floral: soft beige + lavender + sage green — less pink, more elegant
  floral: {
    text: "#2d2443",
    tint: "#9b8ec4",
    background: "#f7f2ec",
    foreground: "#2d2443",
    card: "#fefcf8",
    cardForeground: "#2d2443",
    primary: "#9b8ec4",
    primaryForeground: "#ffffff",
    secondary: "#ede8df",
    secondaryForeground: "#5c5270",
    muted: "#ede8df",
    mutedForeground: "#9b8d9b",
    accent: "#7ab89c",
    accentForeground: "#ffffff",
    destructive: "#e17070",
    destructiveForeground: "#ffffff",
    success: "#7ab89c",
    successForeground: "#ffffff",
    warning: "#d4a463",
    warningForeground: "#ffffff",
    border: "#e2dbd0",
    input: "#ede8df",
    variant: "floral",
  },

  // Forest: soft natural green — airy, botanical, earthy
  forest: {
    text: "#1a3a27",
    tint: "#2d7a4f",
    background: "#eaf2ea",
    foreground: "#1a3a27",
    card: "#f5faf5",
    cardForeground: "#1a3a27",
    primary: "#2d7a4f",
    primaryForeground: "#ffffff",
    secondary: "#d4e8d8",
    secondaryForeground: "#1a3a27",
    muted: "#d4e8d8",
    mutedForeground: "#5a7a65",
    accent: "#4aab72",
    accentForeground: "#ffffff",
    destructive: "#e17070",
    destructiveForeground: "#ffffff",
    success: "#2d7a4f",
    successForeground: "#ffffff",
    warning: "#c4853a",
    warningForeground: "#ffffff",
    border: "#c5dec9",
    input: "#d4e8d8",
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
  floral: 20,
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
