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
import { MotivationToast } from "@/components/MotivationToast";
import { ProgressRing } from "@/components/ProgressRing";
import { RewardPopup } from "@/components/RewardPopup";
import { TaskCard } from "@/components/TaskCard";
import { ThemeBackground } from "@/components/ThemeBackground";
import { useAppContext } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

function getMotivationMessage(completed: number, total: number): string {
  if (total === 0) return "";
  if (completed === 1) return "Great start! Keep going!";
  if (completed === total - 1) return "One more task to unlock!";
  if (completed === total) return "You did it! Apps unlocked!";
  if (completed / total >= 0.5) return "More than halfway there!";
  return "Nice work! Keep the momentum!";
}

function getHeaderMessage(completed: number, total: number): { title: string; sub: string } {
  if (total === 0) return { title: "Let's get started", sub: "Add your first task below" };
  if (completed === 0) return { title: "Ready to crush it?", sub: "No tasks done yet — you got this" };
  if (completed === total) return { title: "All done!", sub: "Your apps are unlocked" };
  if (completed / total >= 0.5) return { title: "Almost there!", sub: `${total - completed} task${total - completed !== 1 ? "s" : ""} left to unlock` };
  return { title: "Keep going!", sub: `${completed} of ${total} tasks done` };
}

export default function TasksScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { tasks, streak, allTasksCompleted, newReward, claimReward } = useAppContext();
  const [showAddTask, setShowAddTask] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const completedCount = tasks.filter((t) => t.completed).length;
  const { title, sub } = getHeaderMessage(completedCount, tasks.length);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const webTopPad = Platform.OS === "web" ? 67 : 0;
  const webBottomPad = Platform.OS === "web" ? 34 : 0;

  const handleTaskComplete = (message: string) => {
    setToastMessage(message);
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      paddingTop: insets.top + webTopPad + 12,
      paddingHorizontal: 20,
    },
    dateText: {
      fontSize: 12,
      color: colors.mutedForeground,
      fontWeight: "600",
      textTransform: "uppercase",
      letterSpacing: 0.8,
    },
    titleRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginTop: 4,
      marginBottom: 20,
    },
    title: {
      fontSize: 26,
      fontWeight: "900",
      color: colors.foreground,
    },
    streakBadge: {
      flexDirection: "row",
      alignItems: "center",
      gap: 5,
      backgroundColor: colors.warning + "20",
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.warning + "30",
    },
    streakText: {
      fontSize: 14,
      fontWeight: "800",
      color: colors.warning,
    },
    heroSection: {
      alignItems: "center",
      paddingVertical: 24,
      marginHorizontal: 16,
      marginBottom: 16,
      backgroundColor: colors.card,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 12,
      elevation: 3,
    },
    heroTitle: {
      fontSize: 22,
      fontWeight: "800",
      color: colors.foreground,
      marginTop: 14,
    },
    heroSub: {
      fontSize: 14,
      color: colors.mutedForeground,
      marginTop: 4,
    },
    unlockedBanner: {
      marginHorizontal: 16,
      marginBottom: 12,
      backgroundColor: colors.success + "18",
      borderRadius: colors.radius,
      padding: 14,
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      borderWidth: 1,
      borderColor: colors.success + "35",
    },
    unlockedText: {
      flex: 1,
      fontSize: 14,
      fontWeight: "700",
      color: colors.success,
    },
    viewBtn: {
      backgroundColor: colors.success,
      paddingHorizontal: 14,
      paddingVertical: 7,
      borderRadius: 20,
    },
    viewBtnText: {
      color: colors.successForeground,
      fontWeight: "800",
      fontSize: 13,
    },
    sectionHeader: {
      paddingHorizontal: 20,
      paddingBottom: 6,
      paddingTop: 4,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    sectionTitle: {
      fontSize: 12,
      fontWeight: "700",
      color: colors.mutedForeground,
      textTransform: "uppercase",
      letterSpacing: 0.8,
    },
    fab: {
      position: "absolute",
      right: 20,
      bottom: insets.bottom + webBottomPad + 88,
      width: 58,
      height: 58,
      borderRadius: 29,
      backgroundColor: colors.primary,
      alignItems: "center",
      justifyContent: "center",
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.4,
      shadowRadius: 12,
      elevation: 8,
    },
    empty: {
      alignItems: "center",
      paddingTop: 50,
      paddingHorizontal: 40,
      gap: 8,
    },
    emptyTitle: {
      fontSize: 17,
      fontWeight: "700",
      color: colors.mutedForeground,
      textAlign: "center",
    },
    emptyBody: {
      fontSize: 14,
      color: colors.mutedForeground,
      textAlign: "center",
      lineHeight: 20,
    },
  });

  return (
    <View style={styles.container}>
      <ThemeBackground />
      <MotivationToast message={toastMessage} onDone={() => setToastMessage(null)} />
      <RewardPopup reward={newReward} onClaim={(day) => claimReward(day)} />

      <View style={styles.header}>
        <Text style={styles.dateText}>{today}</Text>
        <View style={styles.titleRow}>
          <Text style={styles.title}>Daily Tasks</Text>
          {streak > 0 && (
            <View style={styles.streakBadge}>
              <Feather name="zap" size={14} color={colors.warning} />
              <Text style={styles.streakText}>{streak} day{streak !== 1 ? "s" : ""}</Text>
            </View>
          )}
        </View>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskCard task={item} onComplete={handleTaskComplete} />
        )}
        showsVerticalScrollIndicator={false}
        scrollEnabled={tasks.length > 0}
        contentContainerStyle={{
          paddingBottom: insets.bottom + webBottomPad + 100,
          flexGrow: tasks.length === 0 ? 1 : undefined,
        }}
        ListHeaderComponent={
          <>
            <View style={styles.heroSection}>
              <ProgressRing completed={completedCount} total={tasks.length} size={120} strokeWidth={10} />
              <Text style={styles.heroTitle}>{title}</Text>
              <Text style={styles.heroSub}>{sub}</Text>
            </View>

            {allTasksCompleted && (
              <View style={styles.unlockedBanner}>
                <Feather name="unlock" size={18} color={colors.success} />
                <Text style={styles.unlockedText}>All blocked apps are now unlocked!</Text>
                <TouchableOpacity
                  style={styles.viewBtn}
                  onPress={() => router.push("/unlocked")}
                >
                  <Text style={styles.viewBtnText}>View</Text>
                </TouchableOpacity>
              </View>
            )}

            {tasks.length > 0 && (
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>
                  {tasks.length} task{tasks.length !== 1 ? "s" : ""}
                </Text>
              </View>
            )}
          </>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Feather name="clipboard" size={48} color={colors.border} />
            <Text style={styles.emptyTitle}>No tasks yet</Text>
            <Text style={styles.emptyBody}>
              Tap the + button to add tasks that will unlock your apps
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
