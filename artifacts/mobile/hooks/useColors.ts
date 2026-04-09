import { useTheme } from "@/context/ThemeContext";

export function useColors() {
  const { palette } = useTheme();
  return palette;
}
