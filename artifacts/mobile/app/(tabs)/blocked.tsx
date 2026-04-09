import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Svg, { Circle } from "react-native-svg";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AppIcon } from "@/components/AppIcon";
import { ThemeBackground } from "@/components/ThemeBackground";
import { type BlockedApp, useAppContext } from "@/context/AppContext";
import { useLanguage } from "@/context/LanguageContext";
import { useColors } from "@/hooks/useColors";

const APP_PRESETS = [
  { name: "Instagram", icon: "instagram", color: "#E1306C" },
  { name: "TikTok", icon: "music", color: "#010101" },
  { name: "Twitter / X", icon: "twitter", color: "#1DA1F2" },
  { name: "YouTube", icon: "youtube", color: "#FF0000" },
  { name: "Reddit", icon: "globe", color: "#FF4500" },
  { name: "Snapchat", icon: "camera", color: "#FFFC00" },
  { name: "Facebook", icon: "facebook", color: "#1877F2" },
  { name: "LinkedIn", icon: "linkedin", color: "#0077B5" },
  { name: "Pinterest", icon: "image", color: "#E60023" },
  { name: "Discord", icon: "message-circle", color: "#5865F2" },
  { name: "Twitch", icon: "tv", color: "#9146FF" },
  { name: "Netflix", icon: "film", color: "#E50914" },
];

function AppCell({
  app,
  progress,
  isUnlocked,
  tasksLeft,
}: {
  app: BlockedApp;
  progress: number;
  isUnlocked: boolean;
  tasksLeft: number;
}) {
  const colors = useColors();
  const { t } = useLanguage();
  const { removeBlockedApp } = useAppContext();
  const ringSize = 88;
  const strokeWidth = 6;
  const radius = (ringSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress);

  // Ring color: use primary when unlocked, otherwise warm amber progress
  const ringColor = isUnlocked
    ? colors.success
    : progress === 0
    ? colors.border
    : colors.primary;

  const pct = Math.round(progress * 100);

  const styles = StyleSheet.create({
    cell: {
      width: "47%",
      margin: "1.5%",
      alignItems: "center",
      paddingTop: 16,
      paddingBottom: 14,
      paddingHorizontal: 8,
      backgroundColor: colors.card,
      borderRadius: colors.radius + 4,
      borderWidth: 1.5,
      borderColor: isUnlocked ? colors.success + "40" : colors.border,
      shadowColor: isUnlocked ? colors.success : "#000",
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: isUnlocked ? 0.14 : 0.07,
      shadowRadius: isUnlocked ? 12 : 8,
      elevation: isUnlocked ? 5 : 2,
      position: "relative",
    },
    pctBadge: {
      position: "absolute",
      top: 10,
      left: 10,
      backgroundColor: isUnlocked ? colors.success + "20" : colors.primary + "18",
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 12,
    },
    pctText: {
      fontSize: 12,
      fontWeight: "800",
      color: isUnlocked ? colors.success : colors.primary,
    },
    ringContainer: {
      width: ringSize,
      height: ringSize,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 10,
    },
    iconBox: {
      position: "absolute",
      width: ringSize - 16,
      height: ringSize - 16,
      borderRadius: 14,
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
      opacity: isUnlocked ? 1 : progress > 0 ? 0.85 : 0.55,
    },
    lockedOverlay: {
      position: "absolute",
      width: ringSize - 20,
      height: ringSize - 20,
      borderRadius: (ringSize - 20) / 2,
      backgroundColor: "rgba(0,0,0,0.35)",
      alignItems: "center",
      justifyContent: "center",
    },
    appName: {
      fontSize: 13,
      fontWeight: "800",
      color: colors.foreground,
      textAlign: "center",
      marginBottom: 4,
    },
    tasksLeftText: {
      fontSize: 11,
      color: colors.mutedForeground,
      fontWeight: "600",
      textAlign: "center",
    },
    unlockedBadge: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      backgroundColor: colors.success + "18",
      paddingHorizontal: 10,
      paddingVertical: 3,
      borderRadius: 12,
    },
    unlockedText: {
      fontSize: 11,
      fontWeight: "700",
      color: colors.success,
    },
  });

  const isLocked = progress === 0 && !isUnlocked;

  return (
    <View style={styles.cell}>
      {/* Percentage badge */}
      <View style={styles.pctBadge}>
        <Text style={styles.pctText}>{pct}%</Text>
      </View>

      {/* App icon + ring */}
      <View style={styles.ringContainer}>
        <Svg width={ringSize} height={ringSize} style={{ position: "absolute" }}>
          <Circle
            cx={ringSize / 2}
            cy={ringSize / 2}
            r={radius}
            stroke={colors.border}
            strokeWidth={strokeWidth}
            fill="none"
          />
          {progress > 0 && (
            <Circle
              cx={ringSize / 2}
              cy={ringSize / 2}
              r={radius}
              stroke={ringColor}
              strokeWidth={strokeWidth}
              fill="none"
              strokeDasharray={`${circumference} ${circumference}`}
              strokeDashoffset={offset}
              strokeLinecap="round"
              rotation="-90"
              origin={`${ringSize / 2}, ${ringSize / 2}`}
            />
          )}
        </Svg>
        <View style={styles.iconBox}>
          <AppIcon name={app.name} size={isUnlocked ? 60 : 52} />
        </View>
        {isLocked && (
          <View style={styles.lockedOverlay}>
            <Feather name="lock" size={16} color="rgba(255,255,255,0.9)" />
          </View>
        )}
      </View>

      <Text style={styles.appName}>{app.name}</Text>

      {isUnlocked ? (
        <View style={styles.unlockedBadge}>
          <Feather name="unlock" size={10} color={colors.success} />
          <Text style={styles.unlockedText}>{t.unlocked}</Text>
        </View>
      ) : (
        <Text style={styles.tasksLeftText}>
          {tasksLeft > 0 ? t.tasks_left(tasksLeft) : "Add tasks"}
        </Text>
      )}
    </View>
  );
}

export default function BlockedAppsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { t } = useLanguage();
  const { blockedApps, addBlockedApp, removeBlockedApp, tasks, allTasksCompleted } = useAppContext();
  const [showPicker, setShowPicker] = useState(false);

  const webTopPad = Platform.OS === "web" ? 67 : 0;
  const webBottomPad = Platform.OS === "web" ? 34 : 0;

  const completedCount = tasks.filter((t) => t.completed).length;
  const total = tasks.length;
  const progress = total === 0 ? 0 : completedCount / total;
  const tasksLeft = total - completedCount;

  const isAppBlocked = (name: string) => blockedApps.some((a) => a.name === name);

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    header: {
      paddingTop: insets.top + webTopPad + 12,
      paddingHorizontal: 20,
      paddingBottom: 4,
      flexDirection: "row",
      alignItems: "flex-start",
      justifyContent: "space-between",
    },
    headerLeft: { flex: 1 },
    title: { fontSize: 28, fontWeight: "900", color: colors.foreground },
    subtitle: { fontSize: 13, color: colors.mutedForeground, marginTop: 3 },
    bellBtn: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors.card,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: colors.border,
      marginTop: 4,
    },
    statusCard: {
      marginHorizontal: 16,
      marginVertical: 16,
      borderRadius: colors.radius + 4,
      padding: 18,
      backgroundColor: allTasksCompleted ? colors.success + "12" : colors.card,
      borderWidth: 1.5,
      borderColor: allTasksCompleted ? colors.success + "35" : colors.border,
      flexDirection: "row",
      alignItems: "center",
      gap: 16,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.06,
      shadowRadius: 10,
      elevation: 3,
      overflow: "hidden",
    },
    statusIconCircle: {
      width: 52,
      height: 52,
      borderRadius: 26,
      backgroundColor: allTasksCompleted ? colors.success + "22" : colors.primary + "15",
      alignItems: "center",
      justifyContent: "center",
    },
    statusTitle: {
      fontSize: 17,
      fontWeight: "800",
      color: allTasksCompleted ? colors.success : colors.foreground,
    },
    statusSub: {
      fontSize: 13,
      color: colors.mutedForeground,
      marginTop: 3,
    },
    progressBarBg: {
      height: 5,
      backgroundColor: colors.border,
      borderRadius: 3,
      marginTop: 10,
      overflow: "hidden",
    },
    progressBarFill: {
      height: 5,
      borderRadius: 3,
      width: `${progress * 100}%`,
      backgroundColor: allTasksCompleted ? colors.success : colors.primary,
    },
    statusAccent: {
      position: "absolute",
      right: -8,
      top: -8,
      fontSize: 60,
      opacity: 0.07,
    },
    sectionLabel: {
      paddingHorizontal: 20,
      paddingBottom: 8,
      fontSize: 11,
      fontWeight: "700",
      color: colors.mutedForeground,
      textTransform: "uppercase",
      letterSpacing: 1,
    },
    grid: {
      flexDirection: "row",
      flexWrap: "wrap",
      paddingHorizontal: 10,
      paddingBottom: 8,
    },
    addBtn: {
      marginHorizontal: 16,
      marginTop: 4,
      marginBottom: 16,
      backgroundColor: colors.card,
      borderRadius: colors.radius,
      padding: 15,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      borderWidth: 1.5,
      borderColor: colors.primary + "40",
      borderStyle: "dashed",
    },
    addBtnText: {
      fontSize: 15,
      fontWeight: "700",
      color: colors.primary,
    },
    /* Bottom "Finish all tasks" banner */
    finishBanner: {
      marginHorizontal: 16,
      marginBottom: 16,
      backgroundColor: colors.primary + "14",
      borderRadius: colors.radius,
      padding: 16,
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      borderWidth: 1,
      borderColor: colors.primary + "30",
    },
    finishText: {
      flex: 1,
      fontSize: 14,
      fontWeight: "700",
      color: colors.primary,
    },
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.45)",
      justifyContent: "flex-end",
    },
    pickerSheet: {
      backgroundColor: colors.card,
      borderTopLeftRadius: 28,
      borderTopRightRadius: 28,
      paddingTop: 12,
      paddingBottom: insets.bottom + 24,
      maxHeight: "75%",
    },
    pickerHandle: {
      width: 40,
      height: 4,
      borderRadius: 2,
      backgroundColor: colors.border,
      alignSelf: "center",
      marginBottom: 16,
    },
    pickerTitle: {
      fontSize: 20,
      fontWeight: "800",
      color: colors.foreground,
      paddingHorizontal: 20,
      marginBottom: 12,
    },
    presetItem: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 20,
      paddingVertical: 13,
      gap: 14,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    presetIcon: {
      width: 42,
      height: 42,
      borderRadius: 11,
      alignItems: "center",
      justifyContent: "center",
    },
    presetName: {
      fontSize: 15,
      fontWeight: "600",
      color: colors.foreground,
      flex: 1,
    },
  });

  return (
    <View style={styles.container}>
      <ThemeBackground />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + webBottomPad + 80 }}
      >
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.title}>{t.blocked_apps}</Text>
            <Text style={styles.subtitle}>{t.blocked_subtitle}</Text>
          </View>
          <TouchableOpacity style={styles.bellBtn}>
            <Feather name="bell" size={18} color={colors.mutedForeground} />
          </TouchableOpacity>
        </View>

        <View style={styles.statusCard}>
          <Text style={styles.statusAccent}>🔒</Text>
          <View style={styles.statusIconCircle}>
            <Feather
              name={allTasksCompleted ? "unlock" : "lock"}
              size={24}
              color={allTasksCompleted ? colors.success : colors.primary}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.statusTitle}>
              {allTasksCompleted ? "All apps unlocked! 🎉" : t.apps_locked}
            </Text>
            <Text style={styles.statusSub}>
              {allTasksCompleted
                ? "You completed all tasks today"
                : t.complete_to_unlock}
            </Text>
            <View style={styles.progressBarBg}>
              <View style={styles.progressBarFill} />
            </View>
          </View>
        </View>

        {blockedApps.length > 0 && (
          <Text style={styles.sectionLabel}>
            {t.apps_blocked_count(blockedApps.length)}
          </Text>
        )}

        <View style={styles.grid}>
          {blockedApps.map((app) => (
            <AppCell
              key={app.id}
              app={app}
              progress={progress}
              isUnlocked={allTasksCompleted}
              tasksLeft={tasksLeft}
            />
          ))}
        </View>

        {/* "Finish all tasks" bottom banner */}
        {blockedApps.length > 0 && !allTasksCompleted && (
          <View style={styles.finishBanner}>
            <Text style={{ fontSize: 22 }}>✨</Text>
            <Text style={styles.finishText}>
              {t.finish_all}
            </Text>
            <Feather name="chevron-right" size={18} color={colors.primary} />
          </View>
        )}

        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            setShowPicker(true);
          }}
        >
          <Feather name="plus" size={18} color={colors.primary} />
          <Text style={styles.addBtnText}>Add App to Block</Text>
        </TouchableOpacity>

        {blockedApps.length === 0 && (
          <View style={{ alignItems: "center", paddingTop: 20, paddingHorizontal: 40 }}>
            <Text style={{ fontSize: 48 }}>🛡️</Text>
            <Text style={{ color: colors.mutedForeground, textAlign: "center", marginTop: 10, fontSize: 14, lineHeight: 20 }}>
              No blocked apps yet.{"\n"}Add apps you want to restrict.
            </Text>
          </View>
        )}
      </ScrollView>

      <Modal
        visible={showPicker}
        transparent
        animationType="slide"
        onRequestClose={() => setShowPicker(false)}
      >
        <View style={styles.overlay}>
          {/* Tap outside to close */}
          <Pressable style={{ flex: 1 }} onPress={() => setShowPicker(false)} />
          <View style={styles.pickerSheet}>
            <View style={styles.pickerHandle} />
            {/* Header row with close button */}
            <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 20, marginBottom: 4 }}>
              <View style={{ flex: 1 }}>
                <Text style={styles.pickerTitle}>Manage Apps</Text>
                <Text style={{ fontSize: 13, color: colors.mutedForeground, marginBottom: 4 }}>
                  Tap to add or remove apps
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => setShowPicker(false)}
                style={{
                  width: 32, height: 32, borderRadius: 16,
                  backgroundColor: colors.muted,
                  alignItems: "center", justifyContent: "center",
                }}
              >
                <Feather name="x" size={16} color={colors.foreground} />
              </TouchableOpacity>
            </View>
            <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 420 }}>
              {APP_PRESETS.map((preset) => {
                const blocked = isAppBlocked(preset.name);
                const blockedEntry = blockedApps.find((a) => a.name === preset.name);
                return (
                  <TouchableOpacity
                    key={preset.name}
                    style={[styles.presetItem, blocked && { backgroundColor: colors.primary + "08" }]}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      if (blocked && blockedEntry) {
                        removeBlockedApp(blockedEntry.id);
                      } else {
                        addBlockedApp(preset);
                      }
                    }}
                  >
                    <AppIcon name={preset.name} size={42} />
                    <Text style={[styles.presetName, blocked && { color: colors.primary }]}>{preset.name}</Text>
                    {blocked ? (
                      <View style={{
                        flexDirection: "row", alignItems: "center", gap: 4,
                        backgroundColor: colors.primary + "18",
                        paddingHorizontal: 10, paddingVertical: 5, borderRadius: 14,
                      }}>
                        <Feather name="check" size={13} color={colors.primary} />
                        <Text style={{ fontSize: 12, color: colors.primary, fontWeight: "700" }}>Added</Text>
                      </View>
                    ) : (
                      <View style={{
                        flexDirection: "row", alignItems: "center", gap: 4,
                        backgroundColor: colors.secondary,
                        paddingHorizontal: 10, paddingVertical: 5, borderRadius: 14,
                        borderWidth: 1, borderColor: colors.border,
                      }}>
                        <Feather name="plus" size={13} color={colors.mutedForeground} />
                        <Text style={{ fontSize: 12, color: colors.mutedForeground, fontWeight: "700" }}>Add</Text>
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
              <View style={{ height: 24 }} />
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}
