import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

import colors, { type ThemeName } from "@/constants/colors";

type ThemeContextType = {
  themeName: ThemeName;
  setTheme: (name: ThemeName) => void;
  palette: (typeof colors.themes)[ThemeName] & { radius: number };
  unlockedThemes: ThemeName[];
  setUnlockedThemes: (t: ThemeName[]) => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

const THEME_KEY = "@focuslock:theme";
const UNLOCKED_THEMES_KEY = "@focuslock:unlocked_themes";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeName, setThemeName] = useState<ThemeName>("default");
  const [unlockedThemes, setUnlockedThemesState] = useState<ThemeName[]>(["default"]);

  useEffect(() => {
    Promise.all([
      AsyncStorage.getItem(THEME_KEY),
      AsyncStorage.getItem(UNLOCKED_THEMES_KEY),
    ]).then(([stored, storedUnlocked]) => {
      if (stored) setThemeName(stored as ThemeName);
      if (storedUnlocked) setUnlockedThemesState(JSON.parse(storedUnlocked));
    });
  }, []);

  const setTheme = async (name: ThemeName) => {
    setThemeName(name);
    await AsyncStorage.setItem(THEME_KEY, name);
  };

  const setUnlockedThemes = async (themes: ThemeName[]) => {
    setUnlockedThemesState(themes);
    await AsyncStorage.setItem(UNLOCKED_THEMES_KEY, JSON.stringify(themes));
  };

  const palette = { ...colors.themes[themeName], radius: colors.radius };

  return (
    <ThemeContext.Provider
      value={{ themeName, setTheme, palette, unlockedThemes, setUnlockedThemes }}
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
