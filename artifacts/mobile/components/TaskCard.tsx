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

import { type Task, DIFFICULTY_POINTS, useAppContext } from "@/context/AppContext";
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
    { bg: "#fde8f0", color: "#be185d" }, // rose pink
    { bg: "#ede7f6", color: "#6d28d9" }, // lavender
    { bg: "#fef9c3", color: "#a16207" }, // soft yellow
    { bg: "#d1fae5", color: "#065f46" }, // mint green
    { bg: "#fce7f3", color: "#9d174d" }, // petal pink
    { bg: "#e0f2fe", color: "#075985" }, // sky blue
    { bg: "#f3e5f5", color: "#7e22ce" }, // lilac
    { bg: "#dcfce7", color: "#166534" }, // light sage
  ],
  forest: [
    // Dark card backgrounds — forest floor palette (green + brown + neutral)
    { bg: "#2F4F3A", color: "#b8d4bc" }, // dark green
    { bg: "#3B5D46", color: "#c4dac8" }, // moss green
    { bg: "#4E6F58", color: "#d0e0d4" }, // olive green
    { bg: "#6B5E4A", color: "#d8cabb" }, // muted brown
    { bg: "#8A7F6B", color: "#f0e8de" }, // soft forest beige
    { bg: "#364A3C", color: "#a8c4b0" }, // shadow green
    { bg: "#5C5248", color: "#d0c4bc" }, // bark
    { bg: "#425440", color: "#b4c8b4" }, // forest floor
  ],
  ocean: [
    { bg: "#e0f7fa", color: "#006064" }, // aqua
    { bg: "#dbeafe", color: "#1d4ed8" }, // sky blue
    { bg: "#c7d2fe", color: "#3730a3" }, // deep blue
    { bg: "#ccfbf1", color: "#0f766e" }, // teal
    { bg: "#bae6fd", color: "#0369a1" }, // cerulean
    { bg: "#e0e7ff", color: "#4338ca" }, // periwinkle
    { bg: "#d1fae5", color: "#065f46" }, // seafoam
    { bg: "#a5f3fc", color: "#0e7490" }, // crystal
  ],
  fruit: [
    { bg: "#fee2e2", color: "#b91c1c" }, // strawberry red
    { bg: "#ffedd5", color: "#c2410c" }, // orange
    { bg: "#dcfce7", color: "#15803d" }, // kiwi green
    { bg: "#fce7f3", color: "#9d174d" }, // cherry pink
    { bg: "#fef9c3", color: "#a16207" }, // lemon
    { bg: "#f3e5f5", color: "#7e22ce" }, // grape
    { bg: "#fde68a", color: "#b45309" }, // mango
    { bg: "#d1fae5", color: "#065f46" }, // lime
  ],
  candy: [
    { bg: "#fce7f3", color: "#be185d" }, // pink
    { bg: "#dbeafe", color: "#1d4ed8" }, // candy blue
    { bg: "#ede9fe", color: "#6d28d9" }, // purple
    { bg: "#ccfbf1", color: "#0f766e" }, // mint
    { bg: "#fce4ec", color: "#c2185b" }, // bubblegum
    { bg: "#e0e7ff", color: "#4338ca" }, // periwinkle
    { bg: "#f5d0fe", color: "#a21caf" }, // orchid
    { bg: "#d1fae5", color: "#059669" }, // spearmint
  ],
  cleangirl: [
    { bg: "#fdf8f0", color: "#9a6830" }, // cream
    { bg: "#f5e8d4", color: "#7a5030" }, // sand
    { bg: "#ede0cc", color: "#6a4828" }, // beige
    { bg: "#fef9c3", color: "#a16207" }, // soft gold
    { bg: "#f8f2e8", color: "#907050" }, // linen
    { bg: "#e8dece", color: "#605040" }, // parchment
    { bg: "#f5ede0", color: "#a06840" }, // warm oat
    { bg: "#fef3e0", color: "#b07830" }, // honey
  ],
  summer: [
    { bg: "#FCEFE3", color: "#9a6040" }, // warm cream
    { bg: "#FADADD", color: "#9a4060" }, // soft blush pink
    { bg: "#EAF4F4", color: "#406068" }, // light teal mist
    { bg: "#FFF1CC", color: "#9a7020" }, // very soft yellow
    { bg: "#F8E8E0", color: "#885040" }, // rose sand
    { bg: "#E8F0F8", color: "#405870" }, // powder blue
    { bg: "#F0EAE0", color: "#806050" }, // linen
    { bg: "#F4F0E8", color: "#786050" }, // warm parchment
  ],
  autumn: [
    { bg: "#fef3c7", color: "#92400e" }, // amber
    { bg: "#ffedd5", color: "#c2410c" }, // rust
    { bg: "#fef9c3", color: "#b45309" }, // gold
    { bg: "#fee2e2", color: "#9b1c1c" }, // burgundy
    { bg: "#d1fae5", color: "#065f46" }, // forest green
    { bg: "#f5e0d0", color: "#7c4028" }, // bark brown
    { bg: "#fde8d8", color: "#c2410c" }, // ember
    { bg: "#fef9e0", color: "#a16207" }, // ochre
  ],
  christmas: [
    // Boys 🧢 — cool blue / grey / green
    { bg: "#dbeafe", color: "#1d4ed8" }, // sky blue
    { bg: "#e2e8f0", color: "#475569" }, // slate grey
    { bg: "#dcfce7", color: "#166534" }, // sage green
    { bg: "#eff6ff", color: "#1e40af" }, // powder blue
    { bg: "#f1f5f9", color: "#334155" }, // silver grey
    { bg: "#e0ebf8", color: "#1e3a8a" }, // ocean blue
    { bg: "#e6f0e8", color: "#2d5a30" }, // muted forest
    { bg: "#d9e8f5", color: "#1a3a6a" }, // steel blue
  ],
  sunset: [
    { bg: "#fff7ed", color: "#ea580c" }, // warm orange
    { bg: "#fce7f3", color: "#be185d" }, // coral rose
    { bg: "#fef3c7", color: "#b45309" }, // golden
    { bg: "#fde8d8", color: "#c2410c" }, // burnt sienna
    { bg: "#f5d0fe", color: "#86198f" }, // dusk purple
    { bg: "#fee2e2", color: "#b91c1c" }, // deep rose
    { bg: "#ffedd5", color: "#9a3412" }, // amber rust
    { bg: "#fdf4ff", color: "#7e22ce" }, // twilight
  ],
  soft: [
    // Space 🌌 — dark card backgrounds with light text
    { bg: "#1e1040", color: "#c4b0f8" }, // deep navy
    { bg: "#2a0a4a", color: "#e0a8f8" }, // deep purple
    { bg: "#0d1840", color: "#a8c0f8" }, // midnight blue
    { bg: "#1a0838", color: "#d0a0f4" }, // violet
    { bg: "#0f1030", color: "#a0a8f0" }, // cosmic
    { bg: "#1a0a38", color: "#c8a0f0" }, // deep space
    { bg: "#0a1428", color: "#90b8e8" }, // galaxy
    { bg: "#22083a", color: "#d4a0f8" }, // nebula
  ],
  minimal: [
    { bg: "#27272a", color: "#d4d4d8" }, // zinc
    { bg: "#1c1c1f", color: "#a1a1aa" }, // dark
    { bg: "#3f3f46", color: "#e4e4e7" }, // charcoal
    { bg: "#29292c", color: "#71717a" }, // muted
    { bg: "#18181b", color: "#a1a1aa" }, // deep
    { bg: "#3c3c42", color: "#d4d4d8" }, // slate
    { bg: "#26262a", color: "#e4e4e7" }, // mono
    { bg: "#202024", color: "#71717a" }, // ink
  ],
  default: [
    // Spring 🌷 — fresh pastel palette
    { bg: "#dcfce7", color: "#15803d" }, // fresh green
    { bg: "#fce7f3", color: "#be185d" }, // blossom pink
    { bg: "#fef9c3", color: "#a16207" }, // spring yellow
    { bg: "#dbeafe", color: "#1d4ed8" }, // sky blue
    { bg: "#ede9fe", color: "#6d28d9" }, // lilac
    { bg: "#d1fae5", color: "#065f46" }, // mint
    { bg: "#ccfbf1", color: "#0f766e" }, // jade
    { bg: "#fdf4ff", color: "#7e22ce" }, // lavender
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

  // Black Forest: doodle icons are dark/minimal on a crisp white circle
  const isForest = themeVariant === "forest";
  const iconColor = task.completed
    ? colors.success
    : isForest
      ? "#1A1A1A"
      : palette.color;
  const iconCircleBg = task.completed
    ? colors.success + "22"
    : isForest
      ? "rgba(255,255,255,0.92)"
      : "rgba(255,255,255,0.65)";
  // Camera label text: dark for forest (label bg is white), palette color otherwise
  const cameraLabelTextColor = isForest ? "#2A3828" : palette.color;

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
      color: cameraLabelTextColor,
      fontWeight: "700",
    },
    diffBadge: {
      position: "absolute",
      top: 8,
      left: 8,
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: 6,
    },
    diffBadgeText: {
      fontSize: 9,
      fontWeight: "800",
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
        {/* Difficulty badge */}
        {!task.completed && task.difficulty && (() => {
          const diffColors: Record<string, { bg: string; text: string }> = {
            easy:   { bg: "#dcfce7", text: "#16a34a" },
            medium: { bg: "#fef3c7", text: "#d97706" },
            hard:   { bg: "#fee2e2", text: "#dc2626" },
          };
          const dc = diffColors[task.difficulty] ?? diffColors.medium;
          const pts = task.points ?? DIFFICULTY_POINTS[task.difficulty];
          return (
            <View style={[styles.diffBadge, { backgroundColor: dc.bg }]}>
              <Text style={[styles.diffBadgeText, { color: dc.text }]}>{pts}pt</Text>
            </View>
          );
        })()}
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
              size={isForest ? 22 : 24}
              strokeWidth={isForest ? 2.5 : 2}
              color={iconColor}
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
