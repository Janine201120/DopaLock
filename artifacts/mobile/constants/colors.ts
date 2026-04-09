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
  // Spring — fresh pastels, soft green (replaces Classic)
  default: make("#16a34a", "#86efac", "#f0fdf4", "#dcfce7", "#14532d"),

  // Floral: soft beige + lavender + sage green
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

  // Black Forest: immersive dark forest — deep green, readable, mossy
  forest: {
    text: "#cce8d4",
    tint: "#3E7A5E",
    background: "#1E2F23",
    foreground: "#cce8d4",
    card: "#2F4F3A",
    cardForeground: "#cce8d4",
    primary: "#3E7A5E",
    primaryForeground: "#ffffff",
    secondary: "#2A4433",
    secondaryForeground: "#9abfaa",
    muted: "#2A4433",
    mutedForeground: "#7aaa8a",
    accent: "#4E6F58",
    accentForeground: "#ffffff",
    destructive: "#f87171",
    destructiveForeground: "#ffffff",
    success: "#6B8F71",
    successForeground: "#ffffff",
    warning: "#fbbf24",
    warningForeground: "#1E2F23",
    border: "#2A4433",
    input: "#2A4433",
    variant: "forest",
  },

  // Minimal Dark: sleek, clean, no-nonsense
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

  // Space: deep cosmic dark purple
  soft: {
    text: "#e9d5ff",
    tint: "#8b5cf6",
    background: "#0f0520",
    foreground: "#e9d5ff",
    card: "#1e1040",
    cardForeground: "#e9d5ff",
    primary: "#8b5cf6",
    primaryForeground: "#ffffff",
    secondary: "#2d1b5e",
    secondaryForeground: "#c4b5fd",
    muted: "#2d1b5e",
    mutedForeground: "#a78bfa",
    accent: "#c4b5fd",
    accentForeground: "#0f0520",
    destructive: "#f87171",
    destructiveForeground: "#ffffff",
    success: "#4ade80",
    successForeground: "#ffffff",
    warning: "#fbbf24",
    warningForeground: "#ffffff",
    border: "#2d1b5e",
    input: "#2d1b5e",
    variant: "standard",
  },

  fruit: make("#dc2626", "#fb7185", "#fff1f2", "#ffe4e6", "#7f1d1d"),
  candy: {
    ...make("#ec4899", "#f0abfc", "#fdf4ff", "#fae8ff", "#500724"),
    mutedForeground: "#a21caf",
    variant: "standard",
  },

  // Boys: cool blue, grey, green tones
  christmas: make("#1d4ed8", "#60a5fa", "#f0f9ff", "#dbeafe", "#1e3a8a"),

  summer: make("#FFB703", "#FB8500", "#fffbeb", "#fef3c7", "#78350f"),
  autumn: make("#92400e", "#d97706", "#fffbeb", "#fef3c7", "#451a03"),
};

export const THEME_RADII: Record<ThemeName, number> = {
  default: 16,
  floral: 20,
  forest: 10,
  minimal: 8,
  ocean: 14,
  sunset: 14,
  cleangirl: 16,
  soft: 18,
  fruit: 14,
  candy: 20,
  christmas: 12,
  summer: 14,
  autumn: 14,
};

const colors = {
  themes,
  light: themes.default,
  radius: 14,
};

export default colors;
