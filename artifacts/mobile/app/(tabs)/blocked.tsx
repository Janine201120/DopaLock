import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  FlatList,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Svg, { Circle } from "react-native-svg";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { type BlockedApp, useAppContext } from "@/context/AppContext";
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

function getProgressColor(progress: number): string {
  if (progress === 0) return "#ef4444";
  if (progress < 0.5) return "#f97316";
  if (progress < 1) return "#f59e0b";
  return "#22c55e";
}

function AppCell({ app, progress, isUnlocked }: { app: BlockedApp; progress: number; isUnlocked: boolean }) {
  const colors = useColors();
  const { removeBlockedApp } = useAppContext();
  const size = 80;
  const strokeWidth = 5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress);
  const ringColor = getProgressColor(progress);

  const styles = StyleSheet.create({
    cell: {
      width: "30%",
      margin: "1.5%",
      alignItems: "center",
      paddingVertical: 16,
      backgroundColor: colors.card,
      borderRadius: 18,
      borderWidth: 1.5,
      borderColor: isUnlocked ? colors.success + "50" : colors.border,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 8,
      elevation: 2,
    },
    ringContainer: {
      width: size,
      height: size,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 8,
    },
    iconBox: {
      position: "absolute",
      width: size - 20,
      height: size - 20,
      borderRadius: (size - 20) / 2,
      backgroundColor: isUnlocked ? app.color + "25" : colors.muted,
      alignItems: "center",
      justifyContent: "center",
    },
    appName: {
      fontSize: 11,
      fontWeight: "700",
      color: isUnlocked ? colors.foreground : colors.mutedForeground,
      textAlign: "center",
    },
    statusBadge: {
      marginTop: 5,
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: 10,
      backgroundColor: isUnlocked ? colors.success + "20" : colors.destructive + "15",
    },
    statusText: {
      fontSize: 9,
      fontWeight: "700",
      color: isUnlocked ? colors.success : colors.destructive,
      textTransform: "uppercase",
      letterSpacing: 0.5,
    },
    removeBtn: {
      position: "absolute",
      top: 6,
      right: 6,
    },
  });

  return (
    <View style={styles.cell}>
      <TouchableOpacity
        style={styles.removeBtn}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          removeBlockedApp(app.id);
        }}
        hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
      >
        <Feather name="x" size={13} color={colors.mutedForeground} />
      </TouchableOpacity>
      <View style={styles.ringContainer}>
        <Svg width={size} height={size} style={{ position: "absolute" }}>
          <Circle cx={size / 2} cy={size / 2} r={radius} stroke={colors.border} strokeWidth={strokeWidth} fill="none" />
          {progress > 0 && (
            <Circle
              cx={size / 2} cy={size / 2} r={radius}
              stroke={ringColor} strokeWidth={strokeWidth} fill="none"
              strokeDasharray={`${circumference} ${circumference}`}
              strokeDashoffset={offset}
              strokeLinecap="round"
              rotation="-90"
              origin={`${size / 2}, ${size / 2}`}
            />
          )}
        </Svg>
        <View style={styles.iconBox}>
          {isUnlocked ? (
            <Feather name={app.icon as keyof typeof Feather.glyphMap} size={26} color={app.color} />
          ) : (
            <Feather name="lock" size={22} color={colors.mutedForeground} />
          )}
        </View>
      </View>
      <Text style={styles.appName}>{app.name}</Text>
      <View style={styles.statusBadge}>
        <Text style={styles.statusText}>{isUnlocked ? "Free" : "Locked"}</Text>
      </View>
    </View>
  );
}

export default function BlockedAppsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { blockedApps, addBlockedApp, tasks, allTasksCompleted } = useAppContext();
  const [showPicker, setShowPicker] = useState(false);

  const webTopPad = Platform.OS === "web" ? 67 : 0;
  const webBottomPad = Platform.OS === "web" ? 34 : 0;

  const completedCount = tasks.filter((t) => t.completed).length;
  const total = tasks.length;
  const progress = total === 0 ? 0 : completedCount / total;
  const remaining = total - completedCount;

  const availablePresets = APP_PRESETS.filter(
    (p) => !blockedApps.find((a) => a.name === p.name),
  );

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    header: {
      paddingTop: insets.top + webTopPad + 12,
      paddingHorizontal: 20,
      paddingBottom: 16,
    },
    title: { fontSize: 28, fontWeight: "900", color: colors.foreground },
    subtitle: { fontSize: 13, color: colors.mutedForeground, marginTop: 4 },
    statusCard: {
      marginHorizontal: 16,
      marginBottom: 20,
      borderRadius: 20,
      padding: 20,
      backgroundColor: allTasksCompleted ? colors.success + "15" : colors.destructive + "10",
      borderWidth: 1.5,
      borderColor: allTasksCompleted ? colors.success + "35" : colors.destructive + "20",
      flexDirection: "row",
      alignItems: "center",
      gap: 16,
    },
    statusIconCircle: {
      width: 52,
      height: 52,
      borderRadius: 26,
      backgroundColor: allTasksCompleted ? colors.success + "25" : colors.destructive + "20",
      alignItems: "center",
      justifyContent: "center",
    },
    statusTitle: {
      fontSize: 17,
      fontWeight: "800",
      color: allTasksCompleted ? colors.success : colors.destructive,
    },
    statusSub: {
      fontSize: 13,
      color: colors.mutedForeground,
      marginTop: 3,
    },
    progressBarBg: {
      height: 6,
      backgroundColor: colors.border,
      borderRadius: 3,
      marginTop: 10,
      width: "100%",
      overflow: "hidden",
    },
    progressBarFill: {
      height: 6,
      borderRadius: 3,
      width: `${progress * 100}%`,
      backgroundColor: allTasksCompleted ? colors.success : "#f59e0b",
    },
    sectionLabel: {
      paddingHorizontal: 20,
      paddingBottom: 8,
      fontSize: 12,
      fontWeight: "700",
      color: colors.mutedForeground,
      textTransform: "uppercase",
      letterSpacing: 0.8,
    },
    grid: {
      flexDirection: "row",
      flexWrap: "wrap",
      paddingHorizontal: 10,
      paddingBottom: 16,
    },
    addBtn: {
      marginHorizontal: 16,
      marginTop: 8,
      marginBottom: 8,
      backgroundColor: colors.secondary,
      borderRadius: colors.radius,
      padding: 14,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      borderWidth: 1.5,
      borderColor: colors.border,
      borderStyle: "dashed",
    },
    addBtnText: {
      fontSize: 15,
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
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + webBottomPad + 80 }}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Blocked Apps</Text>
          <Text style={styles.subtitle}>
            Complete all tasks to unlock your apps
          </Text>
        </View>

        <View style={styles.statusCard}>
          <View style={styles.statusIconCircle}>
            <Feather
              name={allTasksCompleted ? "unlock" : "lock"}
              size={24}
              color={allTasksCompleted ? colors.success : colors.destructive}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.statusTitle}>
              {allTasksCompleted ? "All apps unlocked!" : "Apps are locked"}
            </Text>
            <Text style={styles.statusSub}>
              {allTasksCompleted
                ? "You completed all tasks today"
                : remaining > 0
                ? `${remaining} task${remaining !== 1 ? "s" : ""} remaining to unlock`
                : "Add tasks to unlock your apps"}
            </Text>
            <View style={styles.progressBarBg}>
              <View style={styles.progressBarFill} />
            </View>
          </View>
        </View>

        <Text style={styles.sectionLabel}>
          {blockedApps.length} app{blockedApps.length !== 1 ? "s" : ""} blocked
        </Text>

        <View style={styles.grid}>
          {blockedApps.map((app) => (
            <AppCell
              key={app.id}
              app={app}
              progress={progress}
              isUnlocked={allTasksCompleted}
            />
          ))}
        </View>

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
            <Feather name="shield-off" size={44} color={colors.border} />
            <Text style={{ color: colors.mutedForeground, textAlign: "center", marginTop: 10, fontSize: 14 }}>
              No blocked apps yet. Add apps you want to restrict.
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
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={() => setShowPicker(false)}
        >
          <TouchableOpacity activeOpacity={1}>
            <View style={styles.pickerSheet}>
              <View style={styles.pickerHandle} />
              <Text style={styles.pickerTitle}>Choose an App</Text>
              <ScrollView showsVerticalScrollIndicator={false}>
                {availablePresets.map((preset) => (
                  <TouchableOpacity
                    key={preset.name}
                    style={styles.presetItem}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      addBlockedApp(preset);
                      setShowPicker(false);
                    }}
                  >
                    <View style={[styles.presetIcon, { backgroundColor: preset.color + "20" }]}>
                      <Feather
                        name={preset.icon as keyof typeof Feather.glyphMap}
                        size={20}
                        color={preset.color}
                      />
                    </View>
                    <Text style={styles.presetName}>{preset.name}</Text>
                    <Feather name="plus-circle" size={22} color={colors.primary} />
                  </TouchableOpacity>
                ))}
                {availablePresets.length === 0 && (
                  <View style={{ padding: 24, alignItems: "center" }}>
                    <Text style={{ color: colors.mutedForeground }}>
                      All preset apps are already added
                    </Text>
                  </View>
                )}
              </ScrollView>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}
