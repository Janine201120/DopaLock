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
import { HeroCardAccent, ThemeBackground } from "@/components/ThemeBackground";
import { useAppContext } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

const GREETINGS = ["Good morning", "Good afternoon", "Good evening"];

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return GREETINGS[0];
  if (h < 17) return GREETINGS[1];
  return GREETINGS[2];
}

function getMotivationSub(completed: number, total: number): string {
  if (total === 0) return "Add your first task below";
  if (completed === 0) return "Let's get started! 💪";
  if (completed === total) return "All done — apps unlocked! 🎉";
  if (completed / total >= 0.5) return "Almost there! Keep going ⚡";
  return "You got this! 🔥";
}

export default function TasksScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { tasks, streak, allTasksCompleted, newReward, claimReward, userName, userAvatar } = useAppContext();
  const [showAddTask, setShowAddTask] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const completedCount = tasks.filter((t) => t.completed).length;
  const total = tasks.length;
  const pct = total === 0 ? 0 : Math.round((completedCount / total) * 100);
  const motivationSub = getMotivationSub(completedCount, total);

  const webTopPad = Platform.OS === "web" ? 67 : 0;
  const webBottomPad = Platform.OS === "web" ? 34 : 0;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    /* ── Top header ─────────────────────────────── */
    header: {
      paddingTop: insets.top + webTopPad + 10,
      paddingHorizontal: 20,
      paddingBottom: 14,
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
    },
    avatarCircle: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: colors.primary + "22",
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 2,
      borderColor: colors.primary + "40",
    },
    avatarText: {
      fontSize: 22,
    },
    greetingArea: {
      flex: 1,
    },
    greetingRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
    },
    greetingName: {
      fontSize: 17,
      fontWeight: "800",
      color: colors.foreground,
    },
    greetingFlower: {
      fontSize: 14,
    },
    greetingSub: {
      fontSize: 12,
      color: colors.mutedForeground,
      fontWeight: "500",
      marginTop: 1,
    },
    bellBtn: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors.card,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: colors.border,
    },
    /* ── Progress hero card (LEFT ring / RIGHT stats) ── */
    heroCard: {
      marginHorizontal: 16,
      marginBottom: 12,
      backgroundColor: colors.card,
      borderRadius: colors.radius + 4,
      borderWidth: 1,
      borderColor: colors.border,
      paddingVertical: 20,
      paddingHorizontal: 20,
      flexDirection: "row",
      alignItems: "center",
      gap: 20,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 10,
      elevation: 3,
      overflow: "hidden",
    },
    heroRight: {
      flex: 1,
    },
    heroPct: {
      fontSize: 38,
      fontWeight: "900",
      color: colors.foreground,
      lineHeight: 42,
    },
    heroLabel: {
      fontSize: 13,
      fontWeight: "600",
      color: colors.mutedForeground,
      marginTop: 2,
    },
    heroSub: {
      fontSize: 13,
      color: colors.primary,
      fontWeight: "700",
      marginTop: 6,
    },
    heroAccent: {
      position: "absolute",
      right: -10,
      top: -10,
      fontSize: 72,
      opacity: 0.06,
    },
    /* ── Unlock banner ─────────────────────────── */
    unlockedBanner: {
      marginHorizontal: 16,
      marginBottom: 10,
      backgroundColor: colors.success + "18",
      borderRadius: colors.radius,
      padding: 12,
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      borderWidth: 1,
      borderColor: colors.success + "35",
    },
    unlockedText: {
      flex: 1,
      fontSize: 13,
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
    /* ── Section header ────────────────────────── */
    sectionHeader: {
      paddingHorizontal: 20,
      paddingBottom: 6,
      paddingTop: 4,
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
    },
    sectionTitle: {
      fontSize: 11,
      fontWeight: "700",
      color: colors.mutedForeground,
      textTransform: "uppercase",
      letterSpacing: 1,
    },
    /* ── FAB ────────────────────────────────────── */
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
      shadowRadius: 14,
      elevation: 8,
    },
    /* ── Empty state ────────────────────────────── */
    empty: {
      alignItems: "center",
      paddingTop: 50,
      paddingHorizontal: 40,
      gap: 8,
    },
    emptyTitle: {
      fontSize: 16,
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

      {/* ── Greeting header ─────────────────────────── */}
      <View style={styles.header}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>{userAvatar}</Text>
        </View>
        <View style={styles.greetingArea}>
          <View style={styles.greetingRow}>
            <Text style={styles.greetingName}>{getGreeting()}, {userName}!</Text>
            <Text style={styles.greetingFlower}>🌸</Text>
          </View>
          <Text style={styles.greetingSub}>Let's earn your freedom</Text>
        </View>
        <TouchableOpacity style={styles.bellBtn}>
          <Feather name="bell" size={18} color={colors.mutedForeground} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        numColumns={2}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskCard task={item} onComplete={(msg) => setToastMessage(msg)} />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 10,
          paddingBottom: insets.bottom + webBottomPad + 100,
          flexGrow: tasks.length === 0 ? 1 : undefined,
        }}
        columnWrapperStyle={{ alignItems: "stretch" }}
        ListHeaderComponent={
          <>
            {/* ── Progress hero: ring LEFT + stats RIGHT ── */}
            <View style={styles.heroCard}>
              <HeroCardAccent />

              <ProgressRing
                completed={completedCount}
                total={total}
                size={100}
                strokeWidth={9}
                overrideColor={colors.primary}
                centerContent={
                  <View style={{ alignItems: "center" }}>
                    <Text style={{ fontSize: 22, fontWeight: "900", color: colors.foreground }}>
                      {completedCount}/{total}
                    </Text>
                    <Text style={{ fontSize: 10, color: colors.mutedForeground, fontWeight: "600" }}>
                      Tasks done
                    </Text>
                  </View>
                }
              />

              <View style={styles.heroRight}>
                <Text style={styles.heroPct}>{pct}%</Text>
                <Text style={styles.heroLabel}>Progress</Text>
                <Text style={styles.heroSub}>{motivationSub}</Text>
                {streak > 0 && (
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 4, marginTop: 8 }}>
                    <Text style={{ fontSize: 13 }}>🔥</Text>
                    <Text style={{ fontSize: 13, fontWeight: "700", color: colors.warning }}>
                      {streak} day streak
                    </Text>
                  </View>
                )}
              </View>
            </View>

            {allTasksCompleted && (
              <View style={styles.unlockedBanner}>
                <Feather name="unlock" size={16} color={colors.success} />
                <Text style={styles.unlockedText}>All blocked apps are now unlocked!</Text>
                <TouchableOpacity style={styles.viewBtn} onPress={() => router.push("/blocked")}>
                  <Text style={styles.viewBtnText}>View</Text>
                </TouchableOpacity>
              </View>
            )}

            {tasks.length > 0 && (
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>YOUR TASKS</Text>
              </View>
            )}
          </>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={{ fontSize: 48 }}>📋</Text>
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
