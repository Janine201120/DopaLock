import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useRef } from "react";
import { Animated, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { useColors } from "@/hooks/useColors";
import { useTheme } from "@/context/ThemeContext";

const REQUIRED = 3;

type Props = {
  plannedCount: number;
  onPress: () => void;
};

export function PlanningTaskCard({ plannedCount, onPress }: Props) {
  const colors = useColors();
  const { themeName } = useTheme();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const isComplete = plannedCount >= REQUIRED;
  const remaining = Math.max(0, REQUIRED - plannedCount);

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.96, duration: 80, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 100, useNativeDriver: true }),
    ]).start();
    onPress();
  };

  const accentColor = isComplete ? colors.success : colors.primary;
  const bgColor = isComplete ? colors.success + "12" : colors.primary + "10";
  const borderColor = isComplete ? colors.success + "40" : colors.primary + "30";

  const styles = StyleSheet.create({
    wrapper: {
      marginHorizontal: 6,
      marginVertical: 6,
    },
    card: {
      backgroundColor: bgColor,
      borderRadius: colors.radius + 2,
      paddingVertical: 18,
      paddingHorizontal: 18,
      borderWidth: 1.5,
      borderColor,
      borderStyle: isComplete ? "solid" : "dashed",
      flexDirection: "row",
      alignItems: "center",
      gap: 14,
      shadowColor: accentColor,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 2,
    },
    iconCircle: {
      width: 52,
      height: 52,
      borderRadius: 16,
      backgroundColor: accentColor + "20",
      alignItems: "center",
      justifyContent: "center",
    },
    textArea: {
      flex: 1,
    },
    taskTitle: {
      fontSize: 15,
      fontWeight: "800",
      color: isComplete ? colors.success : colors.foreground,
      marginBottom: 4,
    },
    progressRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },
    progressBarBg: {
      flex: 1,
      height: 5,
      backgroundColor: colors.border,
      borderRadius: 3,
      overflow: "hidden",
    },
    progressBarFill: {
      height: 5,
      borderRadius: 3,
      backgroundColor: accentColor,
      width: `${Math.min(100, (plannedCount / REQUIRED) * 100)}%`,
    },
    progressLabel: {
      fontSize: 11,
      fontWeight: "800",
      color: accentColor,
      minWidth: 28,
      textAlign: "right",
    },
    statusBadge: {
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 8,
      backgroundColor: accentColor + "20",
    },
    statusText: {
      fontSize: 11,
      fontWeight: "800",
      color: accentColor,
    },
    noPadge: {
      position: "absolute",
      top: -6,
      right: -6,
      width: 18,
      height: 18,
      borderRadius: 9,
      backgroundColor: colors.destructive,
      alignItems: "center",
      justifyContent: "center",
    },
  });

  return (
    <Animated.View style={[styles.wrapper, { transform: [{ scale: scaleAnim }] }]}>
      <TouchableOpacity style={styles.card} onPress={handlePress} activeOpacity={0.8}>
        <View style={{ position: "relative" }}>
          <View style={styles.iconCircle}>
            <Feather
              name={isComplete ? "check-circle" : "calendar"}
              size={24}
              color={accentColor}
            />
          </View>
          {!isComplete && (
            <View style={styles.noPadge}>
              <Text style={{ fontSize: 9, fontWeight: "900", color: "white" }}>!</Text>
            </View>
          )}
        </View>

        <View style={styles.textArea}>
          <Text style={styles.taskTitle}>Plan tasks for tomorrow</Text>
          <View style={styles.progressRow}>
            <View style={styles.progressBarBg}>
              <View style={styles.progressBarFill} />
            </View>
            <Text style={styles.progressLabel}>{plannedCount}/{REQUIRED}</Text>
          </View>
        </View>

        <View style={styles.statusBadge}>
          {isComplete ? (
            <Text style={styles.statusText}>✓ Done</Text>
          ) : (
            <Feather name="chevron-right" size={16} color={accentColor} />
          )}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}
