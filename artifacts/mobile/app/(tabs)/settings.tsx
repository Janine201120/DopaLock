import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAppContext } from "@/context/AppContext";
import { type ThemeName } from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { useColors } from "@/hooks/useColors";

const THEMES: { id: ThemeName; name: string; description: string; preview: string[]; locked: boolean }[] = [
  {
    id: "default",
    name: "Classic",
    description: "Clean indigo — focused and bold",
    preview: ["#4f46e5", "#eef2ff", "#f8fafc"],
    locked: false,
  },
  {
    id: "floral",
    name: "Soft & Floral",
    description: "Pastel pink and lavender — warm and inviting",
    preview: ["#e879a0", "#fce7f3", "#fef6f9"],
    locked: true,
  },
  {
    id: "minimal",
    name: "Minimal Dark",
    description: "Sleek dark tones — distraction-free",
    preview: ["#e4e4e7", "#27272a", "#09090b"],
    locked: true,
  },
];

export default function SettingsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { themeName, setTheme, unlockedThemes } = useTheme();
  const { streak, rewards, userTitle } = useAppContext();

  const webTopPad = Platform.OS === "web" ? 67 : 0;
  const webBottomPad = Platform.OS === "web" ? 34 : 0;

  const claimedRewards = rewards.filter((r) => r.claimed);
  const pendingRewards = rewards.filter((r) => !r.claimed);

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    header: {
      paddingTop: insets.top + webTopPad + 12,
      paddingHorizontal: 20,
      paddingBottom: 16,
    },
    title: { fontSize: 28, fontWeight: "900", color: colors.foreground },
    subtitle: { fontSize: 13, color: colors.mutedForeground, marginTop: 4 },
    profileCard: {
      marginHorizontal: 16,
      marginBottom: 20,
      backgroundColor: colors.card,
      borderRadius: 20,
      padding: 20,
      flexDirection: "row",
      alignItems: "center",
      gap: 16,
      borderWidth: 1,
      borderColor: colors.border,
    },
    avatar: {
      width: 60,
      height: 60,
      borderRadius: 30,
      backgroundColor: colors.primary + "20",
      alignItems: "center",
      justifyContent: "center",
    },
    profileName: { fontSize: 20, fontWeight: "800", color: colors.foreground },
    profileTitle: {
      fontSize: 13,
      color: colors.primary,
      fontWeight: "600",
      marginTop: 3,
    },
    streakInfo: { fontSize: 12, color: colors.mutedForeground, marginTop: 2 },
    sectionLabel: {
      paddingHorizontal: 20,
      paddingBottom: 10,
      paddingTop: 4,
      fontSize: 12,
      fontWeight: "700",
      color: colors.mutedForeground,
      textTransform: "uppercase",
      letterSpacing: 0.8,
    },
    themeCard: {
      marginHorizontal: 16,
      marginBottom: 10,
      backgroundColor: colors.card,
      borderRadius: 18,
      padding: 16,
      flexDirection: "row",
      alignItems: "center",
      gap: 14,
      borderWidth: 2,
    },
    themePreview: {
      flexDirection: "row",
      gap: 4,
    },
    previewDot: {
      width: 18,
      height: 18,
      borderRadius: 9,
      borderWidth: 1.5,
      borderColor: "rgba(0,0,0,0.08)",
    },
    themeInfo: { flex: 1 },
    themeName: { fontSize: 15, fontWeight: "700" },
    themeDesc: { fontSize: 12, color: colors.mutedForeground, marginTop: 3 },
    lockedTag: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      backgroundColor: colors.muted,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 10,
    },
    lockedText: { fontSize: 11, color: colors.mutedForeground, fontWeight: "600" },
    selectedTag: {
      backgroundColor: colors.primary + "20",
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 10,
    },
    selectedText: { fontSize: 11, color: colors.primary, fontWeight: "700" },
    rewardRow: {
      marginHorizontal: 16,
      marginBottom: 8,
      backgroundColor: colors.card,
      borderRadius: colors.radius,
      padding: 14,
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      borderWidth: 1,
      borderColor: colors.border,
    },
    rewardIcon: {
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: "center",
      justifyContent: "center",
    },
    rewardTitle: { fontSize: 14, fontWeight: "700", color: colors.foreground },
    rewardDesc: { fontSize: 12, color: colors.mutedForeground, marginTop: 2 },
    rewardReq: {
      backgroundColor: colors.warning + "20",
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 10,
      marginLeft: "auto",
    },
    rewardReqText: { fontSize: 11, color: colors.warning, fontWeight: "700" },
    rewardClaimed: {
      backgroundColor: colors.success + "20",
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 10,
      marginLeft: "auto",
    },
    rewardClaimedText: { fontSize: 11, color: colors.success, fontWeight: "700" },
  });

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + webBottomPad + 40 }}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>Themes, rewards, and your profile</Text>
        </View>

        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Feather name="user" size={28} color={colors.primary} />
          </View>
          <View>
            <Text style={styles.profileName}>FocusLock User</Text>
            <Text style={styles.profileTitle}>{userTitle}</Text>
            <Text style={styles.streakInfo}>
              {streak} day streak
            </Text>
          </View>
        </View>

        <Text style={styles.sectionLabel}>Choose Theme</Text>

        {THEMES.map((theme) => {
          const isUnlocked = unlockedThemes.includes(theme.id);
          const isSelected = themeName === theme.id;
          const unlockReward = rewards.find((r) => r.type === "theme" && r.value === theme.id);

          return (
            <TouchableOpacity
              key={theme.id}
              style={[
                styles.themeCard,
                {
                  borderColor: isSelected ? colors.primary : colors.border,
                  opacity: isUnlocked ? 1 : 0.7,
                },
              ]}
              onPress={() => {
                if (!isUnlocked) {
                  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
                  return;
                }
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setTheme(theme.id);
              }}
              activeOpacity={0.75}
            >
              <View style={styles.themePreview}>
                {theme.preview.map((color, i) => (
                  <View key={i} style={[styles.previewDot, { backgroundColor: color }]} />
                ))}
              </View>
              <View style={styles.themeInfo}>
                <Text style={[styles.themeName, { color: isSelected ? colors.primary : colors.foreground }]}>
                  {theme.name}
                </Text>
                <Text style={styles.themeDesc}>{theme.description}</Text>
                {!isUnlocked && unlockReward && (
                  <Text style={{ fontSize: 11, color: colors.mutedForeground, marginTop: 4 }}>
                    Unlock at {unlockReward.streakRequired}-day streak
                  </Text>
                )}
              </View>
              {isSelected ? (
                <View style={styles.selectedTag}>
                  <Text style={styles.selectedText}>Active</Text>
                </View>
              ) : !isUnlocked ? (
                <View style={styles.lockedTag}>
                  <Feather name="lock" size={11} color={colors.mutedForeground} />
                  <Text style={styles.lockedText}>Locked</Text>
                </View>
              ) : null}
            </TouchableOpacity>
          );
        })}

        {claimedRewards.length > 0 && (
          <>
            <Text style={[styles.sectionLabel, { marginTop: 12 }]}>Earned Rewards</Text>
            {claimedRewards.map((r) => (
              <View key={r.id} style={styles.rewardRow}>
                <View style={[styles.rewardIcon, { backgroundColor: colors.success + "20" }]}>
                  <Feather name="award" size={18} color={colors.success} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.rewardTitle}>{r.title}</Text>
                  <Text style={styles.rewardDesc}>{r.description}</Text>
                </View>
                <View style={styles.rewardClaimed}>
                  <Text style={styles.rewardClaimedText}>Earned</Text>
                </View>
              </View>
            ))}
          </>
        )}

        {pendingRewards.length > 0 && (
          <>
            <Text style={[styles.sectionLabel, { marginTop: 12 }]}>Upcoming Rewards</Text>
            {pendingRewards.map((r) => (
              <View key={r.id} style={[styles.rewardRow, { opacity: 0.7 }]}>
                <View style={[styles.rewardIcon, { backgroundColor: colors.warning + "20" }]}>
                  <Feather name="gift" size={18} color={colors.warning} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.rewardTitle}>{r.title}</Text>
                  <Text style={styles.rewardDesc}>{r.description}</Text>
                </View>
                <View style={styles.rewardReq}>
                  <Text style={styles.rewardReqText}>{r.streakRequired}d</Text>
                </View>
              </View>
            ))}
          </>
        )}
      </ScrollView>
    </View>
  );
}
