import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React from "react";
import {
  Animated,
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { type Task, useAppContext } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

type Props = {
  task: Task;
};

export function TaskCard({ task }: Props) {
  const colors = useColors();
  const router = useRouter();
  const { completeTask, uncompleteTask, removeTask } = useAppContext();
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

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
        Animated.timing(scaleAnim, {
          toValue: 0.95,
          duration: 80,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
        }),
      ]).start();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      completeTask(task.id);
    }
  };

  const styles = StyleSheet.create({
    card: {
      backgroundColor: colors.card,
      borderRadius: colors.radius,
      marginHorizontal: 16,
      marginVertical: 5,
      padding: 16,
      flexDirection: "row",
      alignItems: "center",
      borderWidth: 1,
      borderColor: task.completed ? colors.primary + "30" : colors.border,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 4,
      elevation: 1,
    },
    checkBox: {
      width: 26,
      height: 26,
      borderRadius: 13,
      borderWidth: 2,
      borderColor: task.completed ? colors.primary : colors.border,
      backgroundColor: task.completed ? colors.primary : "transparent",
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
      fontFamily: Platform.OS === "ios" ? undefined : "Inter_600SemiBold",
    },
    badgeRow: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: 4,
      gap: 6,
    },
    badge: {
      flexDirection: "row",
      alignItems: "center",
      gap: 3,
      paddingHorizontal: 7,
      paddingVertical: 2,
      borderRadius: 20,
      backgroundColor: colors.secondary,
    },
    badgeText: {
      fontSize: 11,
      color: colors.secondaryForeground,
      fontWeight: "500",
    },
    thumbnail: {
      width: 36,
      height: 36,
      borderRadius: 6,
      marginLeft: 8,
    },
    deleteBtn: {
      padding: 6,
      marginLeft: 4,
    },
  });

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity style={styles.card} onPress={handlePress} activeOpacity={0.7}>
        <View style={styles.checkBox}>
          {task.completed && <Feather name="check" size={14} color={colors.primaryForeground} />}
        </View>
        <View style={styles.content}>
          <Text style={styles.title}>{task.title}</Text>
          <View style={styles.badgeRow}>
            {task.requiresPhoto && !task.completed && (
              <View style={styles.badge}>
                <Feather name="camera" size={10} color={colors.secondaryForeground} />
                <Text style={styles.badgeText}>Photo required</Text>
              </View>
            )}
            {task.completed && task.completedAt && (
              <View style={styles.badge}>
                <Feather name="check-circle" size={10} color={colors.success} />
                <Text style={[styles.badgeText, { color: colors.success }]}>Done</Text>
              </View>
            )}
          </View>
        </View>
        {task.completed && task.photoUri ? (
          <Image source={{ uri: task.photoUri }} style={styles.thumbnail} />
        ) : task.requiresPhoto && !task.completed ? (
          <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
        ) : null}
        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            removeTask(task.id);
          }}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Feather name="x" size={16} color={colors.mutedForeground} />
        </TouchableOpacity>
      </TouchableOpacity>
    </Animated.View>
  );
}
