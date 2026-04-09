import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useRef } from "react";
import {
  Animated,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { type Task, useAppContext } from "@/context/AppContext";
import { type ThemeName } from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { useColors } from "@/hooks/useColors";
import { getIconInfoByName, getTaskIcon } from "@/utils/taskIcons";

type Props = {
  task: Task;
  onComplete?: (message: string) => void;
};

type CardColor = { bg: string; color: string };

// Theme-aware card palettes — 8 distinct but cohesive tones per theme
const THEME_CARD_PALETTES: Record<ThemeName, CardColor[]> = {
  floral: [
    { bg: "#fde8f0", color: "#c2185b" }, // rose
    { bg: "#f3e5f5", color: "#7b1fa2" }, // lavender
    { bg: "#fce4ec", color: "#ad1457" }, // blush
    { bg: "#e8f5e9", color: "#558b2f" }, // sage
    { bg: "#fff8f0", color: "#e65100" }, // peach
    { bg: "#f8e4f3", color: "#880e4f" }, // petal
    { bg: "#ede7f6", color: "#4527a0" }, // lilac
    { bg: "#e0f7f4", color: "#00695c" }, // mint
  ],
  forest: [
    { bg: "#e8f5e9", color: "#2e7d32" }, // forest green
    { bg: "#f1f8e9", color: "#558b2f" }, // lime
    { bg: "#efebe9", color: "#5d4037" }, // bark
    { bg: "#e0f2f1", color: "#00695c" }, // teal
    { bg: "#f9fbe7", color: "#827717" }, // olive
    { bg: "#e8f5e9", color: "#1b5e20" }, // deep green
    { bg: "#fbe9e7", color: "#bf360c" }, // cedar
    { bg: "#e1f5fe", color: "#0277bd" }, // sky
  ],
  ocean: [
    { bg: "#e3f2fd", color: "#1565c0" }, // blue
    { bg: "#e0f7fa", color: "#006064" }, // teal
    { bg: "#e0f2f1", color: "#00695c" }, // seafoam
    { bg: "#e8eaf6", color: "#283593" }, // deep blue
    { bg: "#e1f5fe", color: "#0277bd" }, // sky
    { bg: "#f3e5f5", color: "#4a148c" }, // deep navy
    { bg: "#e0e8ff", color: "#3730a3" }, // indigo
    { bg: "#f0fafe", color: "#0284c7" }, // aqua
  ],
  fruit: [
    { bg: "#fce4ec", color: "#c62828" }, // berry
    { bg: "#fff3e0", color: "#e65100" }, // orange
    { bg: "#f3e5f5", color: "#6a1b9a" }, // grape
    { bg: "#fce4ec", color: "#ad1457" }, // cherry
    { bg: "#fff8e1", color: "#f57f17" }, // mango
    { bg: "#f1f8e9", color: "#33691e" }, // kiwi
    { bg: "#fce4ec", color: "#880e4f" }, // plum
    { bg: "#fff3e0", color: "#bf360c" }, // peach
  ],
  candy: [
    { bg: "#fce4ec", color: "#c2185b" }, // hot pink
    { bg: "#f8e0f8", color: "#8e24aa" }, // fuchsia
    { bg: "#ede7f6", color: "#5e35b1" }, // purple
    { bg: "#fce0f0", color: "#e91e8c" }, // bubblegum
    { bg: "#fff0f5", color: "#d81b60" }, // rose
    { bg: "#f0e0ff", color: "#7b1fa2" }, // lavender
    { bg: "#f8f0ff", color: "#6200ea" }, // violet
    { bg: "#ffe0f0", color: "#f50057" }, // pink
  ],
  cleangirl: [
    { bg: "#fefce8", color: "#b45309" }, // gold
    { bg: "#fef9c3", color: "#a16207" }, // honey
    { bg: "#fffbeb", color: "#d97706" }, // amber
    { bg: "#fef3c7", color: "#92400e" }, // caramel
    { bg: "#fff7ed", color: "#c2410c" }, // latte
    { bg: "#fef9ec", color: "#b45309" }, // oat
    { bg: "#fdf6e0", color: "#a16207" }, // cream
    { bg: "#fff8e1", color: "#d97706" }, // warm
  ],
  summer: [
    { bg: "#fffbeb", color: "#ca8a04" }, // sun
    { bg: "#fff3e0", color: "#ea580c" }, // citrus
    { bg: "#fce4ec", color: "#c2185b" }, // coral
    { bg: "#e0f7fa", color: "#0097a7" }, // pool
    { bg: "#f1f8e9", color: "#558b2f" }, // grass
    { bg: "#fff8e1", color: "#f57f17" }, // mango
    { bg: "#fce4ec", color: "#e91e63" }, // watermelon
    { bg: "#e3f2fd", color: "#1976d2" }, // sky
  ],
  autumn: [
    { bg: "#fffbeb", color: "#92400e" }, // amber
    { bg: "#fff3e0", color: "#c2410c" }, // rust
    { bg: "#fef3c7", color: "#d97706" }, // gold
    { bg: "#fce4ec", color: "#9b2335" }, // burgundy
    { bg: "#f1f8e9", color: "#4e7c0f" }, // forest
    { bg: "#efebe9", color: "#5d4037" }, // bark
    { bg: "#fbe9e7", color: "#bf360c" }, // ember
    { bg: "#fff8e1", color: "#b45309" }, // ochre
  ],
  christmas: [
    { bg: "#fef2f2", color: "#b91c1c" }, // red
    { bg: "#f0fdf4", color: "#15803d" }, // green
    { bg: "#fef9c3", color: "#a16207" }, // gold
    { bg: "#fce4ec", color: "#c2185b" }, // cranberry
    { bg: "#e8f5e9", color: "#1b5e20" }, // pine
    { bg: "#fff8e1", color: "#d97706" }, // star
    { bg: "#fce4ec", color: "#b91c1c" }, // holly
    { bg: "#f0fdf4", color: "#166534" }, // wreath
  ],
  sunset: [
    { bg: "#fff7ed", color: "#ea580c" }, // orange
    { bg: "#fce4ec", color: "#c2185b" }, // rose
    { bg: "#fef3c7", color: "#d97706" }, // gold
    { bg: "#fde8d8", color: "#c2410c" }, // burnt
    { bg: "#f3e5f5", color: "#7b1fa2" }, // dusk
    { bg: "#fff0e6", color: "#ea580c" }, // coral
    { bg: "#fce4ec", color: "#9b2335" }, // deep rose
    { bg: "#fff8e1", color: "#f57f17" }, // amber
  ],
  soft: [
    { bg: "#faf5ff", color: "#7c3aed" }, // violet
    { bg: "#ede9fe", color: "#5b21b6" }, // purple
    { bg: "#f5f3ff", color: "#6d28d9" }, // lavender
    { bg: "#fce4ec", color: "#c2185b" }, // rose
    { bg: "#e8eaf6", color: "#4527a0" }, // indigo
    { bg: "#f3e5f5", color: "#7b1fa2" }, // mauve
    { bg: "#e0e7ff", color: "#3730a3" }, // periwinkle
    { bg: "#fdf4ff", color: "#a21caf" }, // orchid
  ],
  minimal: [
    { bg: "#27272a", color: "#d4d4d8" }, // zinc
    { bg: "#1c1c1f", color: "#a1a1aa" }, // dark
    { bg: "#3f3f46", color: "#e4e4e7" }, // charcoal
    { bg: "#27272a", color: "#71717a" }, // muted
    { bg: "#18181b", color: "#a1a1aa" }, // deep
    { bg: "#3f3f46", color: "#d4d4d8" }, // slate
    { bg: "#27272a", color: "#e4e4e7" }, // mono
    { bg: "#1c1c1f", color: "#71717a" }, // ink
  ],
  default: [
    { bg: "#fde8ec", color: "#c0404c" }, // rose
    { bg: "#fff3e0", color: "#c15a00" }, // orange
    { bg: "#e8f5e9", color: "#2e7d32" }, // green
    { bg: "#e3f2fd", color: "#1565c0" }, // blue
    { bg: "#f3e5f5", color: "#6a1b9a" }, // purple
    { bg: "#e8eaf6", color: "#283593" }, // indigo
    { bg: "#e0f7fa", color: "#006064" }, // teal
    { bg: "#fffde7", color: "#cc8800" }, // amber
  ],
};

const SPARKLE_COLORS = ["#9b8ec4", "#7ab89c", "#d4c5e8", "#a8d5c2", "#c4b8e8", "#8ec4a8"];
const SPARKLE_COUNT = SPARKLE_COLORS.length;

export function TaskCard({ task, onComplete }: Props) {
  const colors = useColors();
  const { themeVariant, themeName } = useTheme();
  const router = useRouter();
  const { uncompleteTask, removeTask } = useAppContext();

  const scaleAnim = useRef(new Animated.Value(1)).current;

  // Floral sparkle
  const sparkleAnims = useRef(
    Array.from({ length: SPARKLE_COUNT }, () => new Animated.Value(0)),
  ).current;
  const sparkleFade = useRef(new Animated.Value(0)).current;

  // Forest glow ring
  const glowScale = useRef(new Animated.Value(0.7)).current;
  const glowOpacity = useRef(new Animated.Value(0)).current;

  const iconInfo = task.icon
    ? (getIconInfoByName(task.icon) ?? getTaskIcon(task.title))
    : getTaskIcon(task.title);

  // Category-based slot: each task type gets a consistent palette slot
  const CATEGORY_SLOT: Record<string, number> = {
    Sleep: 6, Exercise: 3, Walk: 3, Food: 4, Clean: 7, Laundry: 7,
    Study: 5, Work: 1, Hydrate: 7, Journal: 4, Shopping: 2,
    Mindful: 6, Call: 1, Health: 0, Goal: 3, Music: 5, Pet: 4, Hygiene: 7,
  };

  // Pick card color from theme-aware palette based on category, fallback to colorIndex
  const themePalette = THEME_CARD_PALETTES[themeName] ?? THEME_CARD_PALETTES.default;
  const catSlot = CATEGORY_SLOT[iconInfo.label];
  const paletteIdx = catSlot !== undefined ? catSlot : (task.colorIndex ?? 0);
  const palette = themePalette[paletteIdx % themePalette.length];
  const cardBg = task.completed ? colors.secondary : palette.bg;
  const cardTextColor = task.completed ? colors.mutedForeground : palette.color;
  const iconCircleBg = task.completed
    ? colors.success + "22"
    : "rgba(255,255,255,0.65)";

  const triggerSparkle = () => {
    sparkleFade.setValue(1);
    sparkleAnims.forEach((a) => a.setValue(0));
    Animated.parallel([
      ...sparkleAnims.map((a) =>
        Animated.timing(a, { toValue: 1, duration: 520, useNativeDriver: true }),
      ),
      Animated.sequence([
        Animated.delay(250),
        Animated.timing(sparkleFade, { toValue: 0, duration: 300, useNativeDriver: true }),
      ]),
    ]).start();
  };

  const triggerGlow = () => {
    glowScale.setValue(0.7);
    glowOpacity.setValue(0.85);
    Animated.parallel([
      Animated.timing(glowScale, { toValue: 2.2, duration: 550, useNativeDriver: true }),
      Animated.timing(glowOpacity, { toValue: 0, duration: 550, useNativeDriver: true }),
    ]).start();
  };

  const handlePress = () => {
    if (task.completed) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      uncompleteTask(task.id);
      return;
    }
    // Camera is the ONLY way to complete tasks
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(`/task/${task.id}`);
  };

  const styles = StyleSheet.create({
    wrapper: {
      width: "50%",
      padding: 6,
    },
    card: {
      backgroundColor: cardBg,
      borderRadius: colors.radius,
      paddingTop: 18,
      paddingBottom: 14,
      paddingHorizontal: 12,
      alignItems: "center",
      minHeight: 148,
      borderWidth: 1.5,
      borderColor: task.completed
        ? colors.success + "30"
        : palette.color + "25",
      shadowColor: task.completed ? colors.success : palette.color,
      shadowOffset: { width: 0, height: task.completed ? 1 : 3 },
      shadowOpacity: task.completed ? 0.05 : 0.12,
      shadowRadius: task.completed ? 4 : 10,
      elevation: task.completed ? 1 : 3,
      overflow: "visible",
      position: "relative",
    },
    iconWrapper: {
      position: "relative",
      width: 54,
      height: 54,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 10,
    },
    glowRing: {
      position: "absolute",
      width: 54,
      height: 54,
      borderRadius: colors.radius,
      backgroundColor: palette.color,
    },
    iconCircle: {
      width: 54,
      height: 54,
      borderRadius: Math.min(colors.radius + 4, 18),
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: iconCircleBg,
    },
    sparkleDot: {
      position: "absolute",
      width: 6,
      height: 6,
      borderRadius: 3,
    },
    checkBadge: {
      position: "absolute",
      bottom: -4,
      right: -4,
      width: 22,
      height: 22,
      borderRadius: 11,
      backgroundColor: colors.success,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 2,
      borderColor: cardBg,
    },
    title: {
      fontSize: 13,
      fontWeight: "700",
      textAlign: "center",
      color: cardTextColor,
      textDecorationLine: task.completed ? "line-through" : "none",
      lineHeight: 18,
      marginBottom: 4,
    },
    cameraLabel: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      marginTop: 6,
      backgroundColor: "rgba(255,255,255,0.6)",
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 10,
    },
    cameraLabelText: {
      fontSize: 10,
      color: palette.color,
      fontWeight: "700",
    },
    thumbnail: {
      width: 42,
      height: 42,
      borderRadius: 8,
      marginTop: 6,
    },
    removeBtn: {
      position: "absolute",
      top: 8,
      right: 8,
      width: 22,
      height: 22,
      borderRadius: 11,
      backgroundColor: "rgba(0,0,0,0.06)",
      alignItems: "center",
      justifyContent: "center",
    },
  });

  return (
    <Animated.View style={[styles.wrapper, { transform: [{ scale: scaleAnim }] }]}>
      <TouchableOpacity style={styles.card} onPress={handlePress} activeOpacity={0.8}>
        {/* Icon area with micro-interactions */}
        <View style={styles.iconWrapper}>
          {/* Glow ring */}
          <Animated.View
            style={[
              styles.glowRing,
              { transform: [{ scale: glowScale }], opacity: glowOpacity },
            ]}
          />

          <View style={styles.iconCircle}>
            <Feather
              name={task.completed ? "check" : (iconInfo.icon as any)}
              size={24}
              color={task.completed ? colors.success : palette.color}
            />
          </View>

          {/* Completion checkmark badge */}
          {task.completed && (
            <View style={styles.checkBadge}>
              <Feather name="check" size={11} color={colors.successForeground} />
            </View>
          )}

          {/* Floral sparkle dots */}
          {themeVariant === "floral" &&
            sparkleAnims.map((anim, i) => {
              const angle = (i / SPARKLE_COUNT) * Math.PI * 2 - Math.PI / 2;
              const tx = anim.interpolate({
                inputRange: [0, 1],
                outputRange: [0, Math.cos(angle) * 30],
              });
              const ty = anim.interpolate({
                inputRange: [0, 1],
                outputRange: [0, Math.sin(angle) * 30],
              });
              return (
                <Animated.View
                  key={i}
                  style={[
                    styles.sparkleDot,
                    {
                      backgroundColor: SPARKLE_COLORS[i],
                      transform: [{ translateX: tx }, { translateY: ty }],
                      opacity: sparkleFade,
                    },
                  ]}
                />
              );
            })}
        </View>

        {/* Title */}
        <Text style={styles.title} numberOfLines={2}>
          {task.title}
        </Text>

        {/* Camera prompt — always shown for incomplete tasks */}
        {!task.completed && (
          <View style={styles.cameraLabel}>
            <Feather name="camera" size={9} color={palette.color} />
            <Text style={styles.cameraLabelText}>Take a photo</Text>
          </View>
        )}

        {/* Photo thumbnail for completed tasks */}
        {task.completed && task.photoUri && (
          <Image source={{ uri: task.photoUri }} style={styles.thumbnail} resizeMode="cover" />
        )}

        {/* Remove button */}
        <TouchableOpacity
          style={styles.removeBtn}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            removeTask(task.id);
          }}
          hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
        >
          <Feather name="x" size={11} color={colors.mutedForeground} />
        </TouchableOpacity>
      </TouchableOpacity>
    </Animated.View>
  );
}
