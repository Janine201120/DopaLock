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

type Props = {
  task: Task;
  onComplete?: (message: string) => void;
};

export function TaskCard({ task, onComplete }: Props) {
  const colors = useColors();
  const router = useRouter();
  const { completeTask, uncompleteTask, removeTask } = useAppContext();
  const scaleAnim = useRef(new Animated.Value(1)).current;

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
        Animated.timing(scaleAnim, { toValue: 0.97, duration: 80, useNativeDriver: true }),
        Animated.spring(scaleAnim, { toValue: 1, friction: 5, useNativeDriver: true }),
      ]).start();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      completeTask(task.id);
      onComplete?.("Nice work! Keep going!");
    }
  };

  const styles = StyleSheet.create({
    wrapper: {
      marginHorizontal: 16,
      marginVertical: 5,
    },
    card: {
      backgroundColor: colors.card,
      borderRadius: colors.radius,
      padding: 16,
      flexDirection: "row",
      alignItems: "center",
      borderWidth: 1.5,
      borderColor: task.completed ? colors.success + "40" : colors.border,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: task.completed ? 0.03 : 0.07,
      shadowRadius: 8,
      elevation: 2,
      opacity: task.completed ? 0.75 : 1,
    },
    checkBox: {
      width: 28,
      height: 28,
      borderRadius: 14,
      borderWidth: 2,
      borderColor: task.completed ? colors.success : colors.border,
      backgroundColor: task.completed ? colors.success : "transparent",
      alignItems: "center",
      justifyContent: "center",
      marginRight: 14,
    },
    content: {
      flex: 1,
    },
    title: {
      fontSize: 15,
      fontWeight: task.completed ? "400" : "600",
      color: task.completed ? colors.mutedForeground : colors.foreground,
      textDecorationLine: task.completed ? "line-through" : "none",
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
      backgroundColor: colors.success + "20",
    },
    completedBadgeText: {
      fontSize: 11,
      color: colors.success,
      fontWeight: "600",
    },
    thumbnail: {
      width: 40,
      height: 40,
      borderRadius: 8,
      marginLeft: 10,
    },
    chevron: {
      marginLeft: 8,
    },
    deleteBtn: {
      padding: 8,
      marginLeft: 4,
    },
  });

  return (
    <Animated.View style={[styles.wrapper, { transform: [{ scale: scaleAnim }] }]}>
      <TouchableOpacity style={styles.card} onPress={handlePress} activeOpacity={0.75}>
        <View style={styles.checkBox}>
          {task.completed && (
            <Feather name="check" size={15} color={colors.successForeground} />
          )}
        </View>
        <View style={styles.content}>
          <Text style={styles.title}>{task.title}</Text>
          <View style={styles.badgeRow}>
            {task.requiresPhoto && !task.completed && (
              <View style={styles.badge}>
                <Feather name="camera" size={11} color={colors.mutedForeground} />
                <Text style={styles.badgeText}>Photo proof</Text>
              </View>
            )}
            {task.completed && (
              <View style={styles.completedBadge}>
                <Feather name="check-circle" size={11} color={colors.success} />
                <Text style={styles.completedBadgeText}>Done</Text>
              </View>
            )}
          </View>
        </View>
        {task.completed && task.photoUri ? (
          <Image source={{ uri: task.photoUri }} style={styles.thumbnail} />
        ) : task.requiresPhoto && !task.completed ? (
          <View style={styles.chevron}>
            <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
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
          <Feather name="x" size={15} color={colors.mutedForeground} />
        </TouchableOpacity>
      </TouchableOpacity>
    </Animated.View>
  );
}
