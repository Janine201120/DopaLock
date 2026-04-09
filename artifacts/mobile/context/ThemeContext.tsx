import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

import colors, { THEME_RADII, type ThemeName, type ThemeVariant } from "@/constants/colors";

type ThemeContextType = {
  themeName: ThemeName;
  themeVariant: ThemeVariant;
  setTheme: (name: ThemeName) => void;
  palette: (typeof colors.themes)[ThemeName] & { radius: number };
  unlockedThemes: ThemeName[];
  setUnlockedThemes: (t: ThemeName[]) => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

const THEME_KEY = "@focuslock:theme";

const ALL_THEME_NAMES: ThemeName[] = [
  "floral", "forest", "default", "fruit", "cleangirl",
  "ocean", "soft", "minimal", "autumn", "summer",
  "sunset", "candy", "christmas",
];

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeName, setThemeName] = useState<ThemeName>("floral");
  const [unlockedThemes, setUnlockedThemesState] = useState<ThemeName[]>(ALL_THEME_NAMES);

  useEffect(() => {
    AsyncStorage.getItem(THEME_KEY).then((stored) => {
      if (stored) setThemeName(stored as ThemeName);
    });
  }, []);

  const setTheme = async (name: ThemeName) => {
    setThemeName(name);
    await AsyncStorage.setItem(THEME_KEY, name);
  };

  const setUnlockedThemes = (_themes: ThemeName[]) => {
    // All themes are always unlocked — no-op kept for API compatibility
  };

  const radius = THEME_RADII[themeName] ?? colors.radius;
  const palette = { ...colors.themes[themeName], radius };
  const themeVariant: ThemeVariant = colors.themes[themeName].variant ?? "standard";

  return (
    <ThemeContext.Provider
      value={{ themeName, themeVariant, setTheme, palette, unlockedThemes, setUnlockedThemes }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
