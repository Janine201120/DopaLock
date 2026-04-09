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

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeName, setThemeName] = useState<ThemeName>("floral");
  const [unlockedThemes, setUnlockedThemesState] = useState<ThemeName[]>(["floral", "forest"]);

  useEffect(() => {
    Promise.all([
      AsyncStorage.getItem(THEME_KEY),
      AsyncStorage.getItem(UNLOCKED_THEMES_KEY),
    ]).then(([stored, storedUnlocked]) => {
      if (stored) setThemeName(stored as ThemeName);
      if (storedUnlocked) {
        const parsed: ThemeName[] = JSON.parse(storedUnlocked);
        const withDefaults = Array.from(new Set([...parsed, "floral", "forest"]));
        setUnlockedThemesState(withDefaults as ThemeName[]);
      }
    });
  }, []);

  const setTheme = async (name: ThemeName) => {
    setThemeName(name);
    await AsyncStorage.setItem(THEME_KEY, name);
  };

  const setUnlockedThemes = async (themes: ThemeName[]) => {
    const withDefaults = Array.from(new Set([...themes, "floral", "forest"])) as ThemeName[];
    setUnlockedThemesState(withDefaults);
    await AsyncStorage.setItem(UNLOCKED_THEMES_KEY, JSON.stringify(withDefaults));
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
