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
import { useTheme } from "@/context/ThemeContext";
import { useColors } from "@/hooks/useColors";
import { getIconInfoByName, getTaskIcon } from "@/utils/taskIcons";

type Props = {
  task: Task;
  onComplete?: (message: string) => void;
};

// 8-color pastel palette — each task gets a visually distinct card
const CARD_PALETTE = [
  { bg: "#fde8ec", color: "#c0404c" }, // rose
  { bg: "#fff3e0", color: "#c15a00" }, // orange
  { bg: "#e8f5e9", color: "#2e7d32" }, // green
  { bg: "#e3f2fd", color: "#1565c0" }, // blue
  { bg: "#f3e5f5", color: "#6a1b9a" }, // purple
  { bg: "#e8eaf6", color: "#283593" }, // indigo
  { bg: "#e0f7fa", color: "#006064" }, // teal
  { bg: "#fffde7", color: "#cc8800" }, // amber
];

const SPARKLE_COLORS = ["#9b8ec4", "#7ab89c", "#d4c5e8", "#a8d5c2", "#c4b8e8", "#8ec4a8"];
const SPARKLE_COUNT = SPARKLE_COLORS.length;

export function TaskCard({ task, onComplete }: Props) {
  const colors = useColors();
  const { themeVariant } = useTheme();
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

  // Pick card color from palette based on colorIndex
  const palette = CARD_PALETTE[(task.colorIndex ?? 0) % CARD_PALETTE.length];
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
