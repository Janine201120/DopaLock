import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Svg, { Circle } from "react-native-svg";

import { useColors } from "@/hooks/useColors";

type Props = {
  completed: number;
  total: number;
  size?: number;
  strokeWidth?: number;
  showLabel?: boolean;
  overrideColor?: string;
  centerContent?: React.ReactNode;
};

function getProgressColor(progress: number, successColor: string): string {
  if (progress === 0) return "#ef4444";
  if (progress < 0.5) return "#f97316";
  if (progress < 1) return "#f59e0b";
  return successColor;
}

export function ProgressRing({
  completed,
  total,
  size = 100,
  strokeWidth = 8,
  showLabel = true,
  overrideColor,
  centerContent,
}: Props) {
  const colors = useColors();
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = total === 0 ? 0 : completed / total;
  const strokeDashoffset = circumference * (1 - progress);
  const ringColor = overrideColor ?? getProgressColor(progress, colors.success);

  const styles = StyleSheet.create({
    container: {
      width: size,
      height: size,
      alignItems: "center",
      justifyContent: "center",
    },
    svg: {
      position: "absolute",
    },
    textContainer: {
      alignItems: "center",
    },
    fraction: {
      fontSize: size * 0.22,
      fontWeight: "800",
      color: colors.foreground,
    },
    label: {
      fontSize: size * 0.1,
      color: colors.mutedForeground,
      fontWeight: "500",
    },
  });

  return (
    <View style={styles.container}>
      <Svg width={size} height={size} style={styles.svg}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={colors.border}
          strokeWidth={strokeWidth}
          fill="none"
        />
        {(total > 0 || completed > 0) && (
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={ringColor}
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            rotation="-90"
            origin={`${size / 2}, ${size / 2}`}
          />
        )}
      </Svg>
      {centerContent ?? (
        showLabel && (
          <View style={styles.textContainer}>
            <Text style={styles.fraction}>
              {completed}/{total}
            </Text>
            <Text style={styles.label}>done</Text>
          </View>
        )
      )}
    </View>
  );
}
