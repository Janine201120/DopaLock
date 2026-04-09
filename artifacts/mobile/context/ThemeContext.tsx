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

const BASE_THEMES: ThemeName[] = [
  "default", "floral", "forest", "fruit", "cleangirl",
  "soft", "minimal", "autumn", "summer", "christmas",
];

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeName, setThemeName] = useState<ThemeName>("floral");
  const [unlockedThemes, setUnlockedThemesState] = useState<ThemeName[]>(BASE_THEMES);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    Promise.all([
      AsyncStorage.getItem(THEME_KEY),
      AsyncStorage.getItem(UNLOCKED_THEMES_KEY),
    ]).then(([storedTheme, storedUnlocked]) => {
      if (storedTheme) setThemeName(storedTheme as ThemeName);
      if (storedUnlocked) {
        try {
          setUnlockedThemesState(JSON.parse(storedUnlocked) as ThemeName[]);
        } catch {
          setUnlockedThemesState(BASE_THEMES);
        }
      }
      setIsLoaded(true);
    });
  }, []);

  const setTheme = async (name: ThemeName) => {
    setThemeName(name);
    await AsyncStorage.setItem(THEME_KEY, name);
  };

  const setUnlockedThemes = async (themes: ThemeName[]) => {
    setUnlockedThemesState(themes);
    await AsyncStorage.setItem(UNLOCKED_THEMES_KEY, JSON.stringify(themes));
    // If current theme was just locked, fallback to floral
    if (!themes.includes(themeName)) {
      setThemeName("floral");
      await AsyncStorage.setItem(THEME_KEY, "floral");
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
