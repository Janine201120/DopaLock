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
const UNLOCKED_THEMES_KEY = "@focuslock:unlocked_themes";

const BASE_THEMES: ThemeName[] = ["default"];

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeName, setThemeName] = useState<ThemeName>("default");
  const [unlockedThemes, setUnlockedThemesState] = useState<ThemeName[]>(BASE_THEMES);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Only restore the active theme name — unlocked list is always set by AppContext
    // to avoid stale data (e.g. old seasonal unlocks) persisting across sessions
    AsyncStorage.getItem(THEME_KEY).then((storedTheme) => {
      if (storedTheme) setThemeName(storedTheme as ThemeName);
      setIsLoaded(true);
    });
    // Clear any stale stored unlocked themes so AppContext always wins
    AsyncStorage.removeItem(UNLOCKED_THEMES_KEY);
  }, []);

  const setTheme = async (name: ThemeName) => {
    setThemeName(name);
    await AsyncStorage.setItem(THEME_KEY, name);
  };

  const setUnlockedThemes = async (themes: ThemeName[]) => {
    setUnlockedThemesState(themes);
    await AsyncStorage.setItem(UNLOCKED_THEMES_KEY, JSON.stringify(themes));
    // If current theme was just locked, fallback to default (Classic)
    if (!themes.includes(themeName)) {
      setThemeName("default");
      await AsyncStorage.setItem(THEME_KEY, "default");
    }
  };

  const radius = THEME_RADII[themeName] ?? colors.radius;
  const palette = { ...colors.themes[themeName], radius };
  const themeVariant: ThemeVariant = colors.themes[themeName].variant ?? "standard";

  return (
    <ThemeContext.Provider value={{ themeName, themeVariant, setTheme, palette, unlockedThemes, setUnlockedThemes }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
