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
import { useColors } from "@/hooks/useColors";
import { getIconInfoByName, getTaskIcon } from "@/utils/taskIcons";

type Props = {
  task: Task;
  onComplete?: (message: string) => void;
};

const MOTIVATION = [
  "Nice work! Keep going! 🔥",
  "One step closer! 💪",
  "You're on fire! ⚡",
  "Crushing it! 🎯",
  "That's the spirit! ✨",
];

export function TaskCard({ task, onComplete }: Props) {
  const colors = useColors();
  const router = useRouter();
  const { completeTask, uncompleteTask, removeTask } = useAppContext();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const iconInfo = task.icon
    ? (getIconInfoByName(task.icon) ?? getTaskIcon(task.title))
    : getTaskIcon(task.title);

  const handlePress = () => {
    if (task.completed) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      uncompleteTask(task.id);
      return;
    }
    if (task.requiresPhoto) {
      router.push(`/task/${task.id}`);
    } else {
      Animated.sequence([
        Animated.timing(scaleAnim, { toValue: 0.96, duration: 80, useNativeDriver: true }),
        Animated.spring(scaleAnim, { toValue: 1, friction: 4, useNativeDriver: true }),
      ]).start();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      completeTask(task.id);
      onComplete?.(MOTIVATION[Math.floor(Math.random() * MOTIVATION.length)]);
    }
  };

  const styles = StyleSheet.create({
    wrapper: {
      marginHorizontal: 16,
      marginVertical: 5,
    },
    card: {
      backgroundColor: colors.card,
      borderRadius: 18,
      paddingVertical: 14,
      paddingHorizontal: 14,
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      borderWidth: 1.5,
      borderColor: task.completed ? colors.success + "35" : colors.border,
      shadowColor: task.completed ? colors.success : "#000",
      shadowOffset: { width: 0, height: task.completed ? 1 : 3 },
      shadowOpacity: task.completed ? 0.06 : 0.09,
      shadowRadius: task.completed ? 4 : 10,
      elevation: task.completed ? 1 : 3,
    },
    iconCircle: {
      width: 46,
      height: 46,
      borderRadius: 14,
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    },
    content: {
      flex: 1,
      minWidth: 0,
    },
    title: {
      fontSize: 15,
      fontWeight: task.completed ? "500" : "700",
      color: task.completed ? colors.mutedForeground : colors.foreground,
      textDecorationLine: task.completed ? "line-through" : "none",
      lineHeight: 20,
    },
    badgeRow: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: 5,
      gap: 6,
    },
    badge: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 20,
      backgroundColor: colors.secondary,
    },
    badgeText: {
      fontSize: 11,
      color: colors.mutedForeground,
      fontWeight: "600",
    },
    completedBadge: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 20,
      backgroundColor: colors.success + "18",
    },
    completedBadgeText: {
      fontSize: 11,
      color: colors.success,
      fontWeight: "700",
    },
    rightSide: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      flexShrink: 0,
    },
    thumbnail: {
      width: 44,
      height: 44,
      borderRadius: 10,
    },
    photoHint: {
      flexDirection: "row",
      alignItems: "center",
      gap: 3,
      backgroundColor: colors.primary + "12",
      paddingHorizontal: 8,
      paddingVertical: 5,
      borderRadius: 10,
    },
    photoHintText: {
      fontSize: 11,
      color: colors.primary,
      fontWeight: "700",
    },
    deleteBtn: {
      width: 28,
      height: 28,
      borderRadius: 14,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.muted,
    },
  });

  return (
    <Animated.View style={[styles.wrapper, { transform: [{ scale: scaleAnim }] }]}>
      <TouchableOpacity style={styles.card} onPress={handlePress} activeOpacity={0.75}>
        <TouchableOpacity
          onPress={handlePress}
          activeOpacity={0.8}
          hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
        >
          <View
            style={[
              styles.iconCircle,
              {
                backgroundColor: task.completed ? colors.success : iconInfo.bg,
              },
            ]}
          >
            <Feather
              name={task.completed ? "check" : (iconInfo.icon as any)}
              size={20}
              color={task.completed ? colors.successForeground : iconInfo.color}
            />
          </View>
        </TouchableOpacity>

        <View style={styles.content}>
          <Text style={styles.title} numberOfLines={2}>
            {task.title}
          </Text>
          <View style={styles.badgeRow}>
            {task.requiresPhoto && !task.completed && (
              <View style={styles.badge}>
                <Feather name="camera" size={10} color={colors.mutedForeground} />
                <Text style={styles.badgeText}>Photo proof</Text>
              </View>
            )}
            {task.completed && (
              <View style={styles.completedBadge}>
                <Feather name="check-circle" size={10} color={colors.success} />
                <Text style={styles.completedBadgeText}>Done!</Text>
              </View>
            )}
          </View>
        </View>

        <View style={styles.rightSide}>
          {task.completed && task.photoUri ? (
            <Image source={{ uri: task.photoUri }} style={styles.thumbnail} />
          ) : task.requiresPhoto && !task.completed ? (
            <View style={styles.photoHint}>
              <Feather name="camera" size={12} color={colors.primary} />
              <Text style={styles.photoHintText}>Tap</Text>
            </View>
          ) : null}
          <TouchableOpacity
            style={styles.deleteBtn}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              removeTask(task.id);
            }}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Feather name="x" size={13} color={colors.mutedForeground} />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}
