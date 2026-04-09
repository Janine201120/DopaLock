import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AddTaskSheet } from "@/components/AddTaskSheet";
import { ProgressRing } from "@/components/ProgressRing";
import { TaskCard } from "@/components/TaskCard";
import { useAppContext } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

export default function TasksScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { tasks, streak, allTasksCompleted } = useAppContext();
  const [showAddTask, setShowAddTask] = useState(false);

  const completedCount = tasks.filter((t) => t.completed).length;
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const webTopPad = Platform.OS === "web" ? 67 : 0;
  const webBottomPad = Platform.OS === "web" ? 34 : 0;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      paddingTop: insets.top + webTopPad + 8,
      paddingHorizontal: 20,
      paddingBottom: 0,
    },
    dateText: {
      fontSize: 13,
      color: colors.mutedForeground,
      fontWeight: "500",
      textTransform: "uppercase",
      letterSpacing: 0.5,
    },
    titleRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginTop: 4,
    },
    title: {
      fontSize: 28,
      fontWeight: "800",
      color: colors.foreground,
    },
    streakBadge: {
      flexDirection: "row",
      alignItems: "center",
      gap: 5,
      backgroundColor: colors.warning + "20",
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: 20,
    },
    streakText: {
      fontSize: 14,
      fontWeight: "700",
      color: colors.warning,
    },
    progressSection: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 16,
      gap: 20,
    },
    progressInfo: {
      flex: 1,
    },
    progressLabel: {
      fontSize: 13,
      color: colors.mutedForeground,
      marginBottom: 4,
    },
    progressFraction: {
      fontSize: 15,
      fontWeight: "700",
      color: colors.foreground,
    },
    unlockedBanner: {
      marginHorizontal: 16,
      marginBottom: 12,
      backgroundColor: colors.success + "15",
      borderRadius: colors.radius,
      padding: 14,
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      borderWidth: 1,
      borderColor: colors.success + "30",
    },
    unlockedText: {
      flex: 1,
      fontSize: 14,
      fontWeight: "600",
      color: colors.success,
    },
    viewUnlockedBtn: {
      backgroundColor: colors.success,
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 20,
    },
    viewUnlockedBtnText: {
      color: colors.successForeground,
      fontWeight: "700",
      fontSize: 13,
    },
    sectionHeader: {
      paddingHorizontal: 20,
      paddingBottom: 8,
      paddingTop: 4,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    sectionTitle: {
      fontSize: 13,
      fontWeight: "600",
      color: colors.mutedForeground,
      textTransform: "uppercase",
      letterSpacing: 0.5,
    },
    fab: {
      position: "absolute",
      right: 20,
      bottom: insets.bottom + webBottomPad + 90,
      width: 56,
      height: 56,
      borderRadius: 28,
      backgroundColor: colors.primary,
      alignItems: "center",
      justifyContent: "center",
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.35,
      shadowRadius: 8,
      elevation: 6,
    },
    empty: {
      alignItems: "center",
      paddingTop: 60,
      paddingHorizontal: 40,
    },
    emptyTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: colors.mutedForeground,
      marginTop: 12,
      textAlign: "center",
    },
    emptyBody: {
      fontSize: 13,
      color: colors.mutedForeground,
      textAlign: "center",
      marginTop: 6,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.dateText}>{today}</Text>
        <View style={styles.titleRow}>
          <Text style={styles.title}>Daily Tasks</Text>
          {streak > 0 && (
            <View style={styles.streakBadge}>
              <Feather name="zap" size={14} color={colors.warning} />
              <Text style={styles.streakText}>{streak}</Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.progressSection}>
        <ProgressRing completed={completedCount} total={tasks.length} size={88} />
        <View style={styles.progressInfo}>
          <Text style={styles.progressLabel}>
            {tasks.length === 0
              ? "No tasks yet"
              : allTasksCompleted
              ? "All done! Apps unlocked."
              : `${tasks.length - completedCount} task${tasks.length - completedCount !== 1 ? "s" : ""} remaining`}
          </Text>
          <Text style={styles.progressFraction}>
            {completedCount} of {tasks.length} completed
          </Text>
        </View>
      </View>

      {allTasksCompleted && (
        <View style={styles.unlockedBanner}>
          <Feather name="unlock" size={18} color={colors.success} />
          <Text style={styles.unlockedText}>All blocked apps are now unlocked!</Text>
          <TouchableOpacity
            style={styles.viewUnlockedBtn}
            onPress={() => router.push("/unlocked")}
          >
            <Text style={styles.viewUnlockedBtnText}>View</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          {tasks.length > 0 ? `${tasks.length} task${tasks.length !== 1 ? "s" : ""}` : ""}
        </Text>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TaskCard task={item} />}
        contentContainerStyle={{
          paddingBottom: insets.bottom + webBottomPad + 100,
          flexGrow: tasks.length === 0 ? 1 : undefined,
        }}
        scrollEnabled={tasks.length > 0}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Feather name="clipboard" size={44} color={colors.border} />
            <Text style={styles.emptyTitle}>No tasks yet</Text>
            <Text style={styles.emptyBody}>
              Tap the + button to add your first daily task
            </Text>
          </View>
        }
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          setShowAddTask(true);
        }}
      >
        <Feather name="plus" size={26} color={colors.primaryForeground} />
      </TouchableOpacity>

      <AddTaskSheet visible={showAddTask} onClose={() => setShowAddTask(false)} />
    </View>
  );
}
