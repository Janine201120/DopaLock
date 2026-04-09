import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useRef, useState } from "react";
import {
  Animated,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { RewardPopup } from "@/components/RewardPopup";
import { type BoostType, useAppContext } from "@/context/AppContext";
import { type ThemeName } from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { useColors } from "@/hooks/useColors";

type ThemeInfo = {
  id: ThemeName;
  name: string;
  emoji: string;
  description: string;
  unlockDay: number;
  preview: [string, string, string];
  category: string;
};

const ALL_THEMES: ThemeInfo[] = [
  {
    id: "floral",
    name: "Soft & Floral",
    emoji: "🌸",
    description: "Pastel pink & lavender",
    unlockDay: 0,
    preview: ["#e879a0", "#c084fc", "#fdf0f8"],
    category: "Lifestyle",
  },
  {
    id: "forest",
    name: "Dark Forest",
    emoji: "🌿",
    description: "Neon green on charcoal",
    unlockDay: 0,
    preview: ["#22c55e", "#4ade80", "#0a1a0f"],
    category: "Nature",
  },
  {
    id: "default",
    name: "Classic",
    emoji: "💜",
    description: "Clean indigo",
    unlockDay: 0,
    preview: ["#4f46e5", "#818cf8", "#f8fafc"],
    category: "Standard",
  },
  {
    id: "fruit",
    name: "Fruit",
    emoji: "🍓",
    description: "Bold berry tones",
    unlockDay: 2,
    preview: ["#dc2626", "#fb7185", "#fff1f2"],
    category: "Fun",
  },
  {
    id: "cleangirl",
    name: "Clean Girl",
    emoji: "✨",
    description: "Warm gold aesthetic",
    unlockDay: 3,
    preview: ["#b45309", "#fbbf24", "#fefce8"],
    category: "Lifestyle",
  },
  {
    id: "ocean",
    name: "Ocean",
    emoji: "🌊",
    description: "Cool deep blue",
    unlockDay: 10,
    preview: ["#0284c7", "#38bdf8", "#f0f9ff"],
    category: "Nature",
  },
  {
    id: "soft",
    name: "Soft Aesthetic",
    emoji: "🪐",
    description: "Dreamy purple",
    unlockDay: 12,
    preview: ["#7c3aed", "#a78bfa", "#faf5ff"],
    category: "Lifestyle",
  },
  {
    id: "minimal",
    name: "Minimal Dark",
    emoji: "🌑",
    description: "Sleek & focused",
    unlockDay: 14,
    preview: ["#e4e4e7", "#71717a", "#09090b"],
    category: "Standard",
  },
  {
    id: "autumn",
    name: "Autumn",
    emoji: "🍂",
    description: "Warm amber & brown",
    unlockDay: 15,
    preview: ["#92400e", "#d97706", "#fffbeb"],
    category: "Seasonal",
  },
  {
    id: "summer",
    name: "Summer",
    emoji: "☀️",
    description: "Sun-kissed yellow",
    unlockDay: 18,
    preview: ["#ca8a04", "#fbbf24", "#fffbeb"],
    category: "Seasonal",
  },
  {
    id: "sunset",
    name: "Sunset",
    emoji: "🌅",
    description: "Warm coral & orange",
    unlockDay: 20,
    preview: ["#ea580c", "#fb923c", "#fff7ed"],
    category: "Nature",
  },
  {
    id: "candy",
    name: "Candy",
    emoji: "🍬",
    description: "Sweet hot pink",
    unlockDay: 25,
    preview: ["#ec4899", "#f0abfc", "#fdf4ff"],
    category: "Fun",
  },
  {
    id: "christmas",
    name: "Christmas",
    emoji: "🎄",
    description: "Classic red & green",
    unlockDay: 30,
    preview: ["#dc2626", "#4ade80", "#fef2f2"],
    category: "Seasonal",
  },
];

const BOOST_INFO: Record<BoostType, { name: string; emoji: string; description: string; color: string; icon: string }> = {
  task_skip: {
    name: "Task Skip",
    emoji: "⏭️",
    description: "Skip any task without completing it",
    color: "#8b5cf6",
    icon: "skip-forward",
  },
  streak_shield: {
    name: "Streak Shield",
    emoji: "🛡️",
    description: "Protect your streak for one missed day",
    color: "#0284c7",
    icon: "shield",
  },
  extra_time: {
    name: "Extra Time",
    emoji: "⏱️",
    description: "+30 min extra app access time",
    color: "#16a34a",
    icon: "clock",
  },
  second_chance: {
    name: "Second Chance",
    emoji: "🔄",
    description: "Restore a deleted task",
    color: "#ea580c",
    icon: "rotate-ccw",
  },
};

const LEVELS = [
  { name: "Beginner", minStreak: 0, maxStreak: 6, color: "#94a3b8", icon: "star" },
  { name: "Consistent", minStreak: 7, maxStreak: 20, color: "#f59e0b", icon: "zap" },
  { name: "Discipline Mode", minStreak: 21, maxStreak: 59, color: "#8b5cf6", icon: "shield" },
  { name: "Unstoppable", minStreak: 60, maxStreak: 999, color: "#ef4444", icon: "award" },
];

function getLevel(streak: number) {
  return [...LEVELS].reverse().find((l) => streak >= l.minStreak) ?? LEVELS[0];
}

function getNextLevel(streak: number) {
  return LEVELS.find((l) => streak < l.minStreak);
}

export default function SettingsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { themeName, setTheme, unlockedThemes } = useTheme();
  const {
    streak,
    userTitle,
    boosts,
    scheduledRewards,
    friends,
    weeklyCompetition,
    useBoost,
    claimReward,
    claimWeeklyReward,
  } = useAppContext();

  const webTopPad = Platform.OS === "web" ? 67 : 0;
  const webBottomPad = Platform.OS === "web" ? 34 : 0;

  const [activeCategory, setActiveCategory] = useState("All");
  const [pendingReward, setPendingReward] = useState<(typeof scheduledRewards)[0] | null>(null);

  const categories = ["All", "Standard", "Lifestyle", "Nature", "Fun", "Seasonal"];

  const level = getLevel(streak);
  const nextLevel = getNextLevel(streak);
  const levelProgress = nextLevel
    ? (streak - level.minStreak) / (nextLevel.minStreak - level.minStreak)
    : 1;

  const claimedRewards = scheduledRewards.filter((r) => r.claimed);
  const pendingRewards = scheduledRewards.filter((r) => !r.claimed);
  const nextReward = pendingRewards[0];
  const upcomingPreview = pendingRewards.slice(0, 3);

  const hasBoosts = Object.values(boosts).some((v) => v > 0);
  const totalBoosts = Object.values(boosts).reduce((a, b) => a + b, 0);

  const maxFriendStreak = friends.length > 0 ? Math.max(...friends.map((f) => f.streak)) : 0;
  const weekDaysIn = (() => {
    const weekStart = new Date(weeklyCompetition.weekStartDate + "T00:00:00");
    const today = new Date();
    return Math.min(7, Math.floor((today.getTime() - weekStart.getTime()) / (1000 * 60 * 60 * 24)));
  })();

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    scroll: { flex: 1 },
    header: {
      paddingTop: insets.top + webTopPad + 12,
      paddingHorizontal: 20,
      paddingBottom: 16,
    },
    title: { fontSize: 28, fontWeight: "900", color: colors.foreground },
    subtitle: { fontSize: 13, color: colors.mutedForeground, marginTop: 4 },

    profileCard: {
      marginHorizontal: 16,
      marginBottom: 16,
      borderRadius: 24,
      padding: 20,
      backgroundColor: colors.card,
      borderWidth: 1.5,
      borderColor: level.color + "40",
      shadowColor: level.color,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.18,
      shadowRadius: 16,
      elevation: 6,
    },
    profileTop: {
      flexDirection: "row",
      alignItems: "center",
      gap: 16,
      marginBottom: 20,
    },
    avatarWrapper: {
      position: "relative",
    },
    avatar: {
      width: 68,
      height: 68,
      borderRadius: 34,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 3,
    },
    avatarText: { fontSize: 30 },
    profileRight: { flex: 1 },
    username: { fontSize: 20, fontWeight: "900", color: colors.foreground },
    titleBadge: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      marginTop: 4,
    },
    titleText: {
      fontSize: 13,
      fontWeight: "700",
    },
    streakRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 5,
      marginTop: 6,
    },
    streakText: {
      fontSize: 22,
      fontWeight: "900",
    },
    streakLabel: { fontSize: 13, color: colors.mutedForeground, fontWeight: "600" },
    levelSection: {},
    levelRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 8,
    },
    levelBadge: {
      flexDirection: "row",
      alignItems: "center",
      gap: 5,
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 12,
    },
    levelText: { fontSize: 13, fontWeight: "800" },
    nextLevelText: { fontSize: 12, color: colors.mutedForeground, fontWeight: "600" },
    progressTrack: {
      height: 8,
      backgroundColor: colors.muted,
      borderRadius: 4,
      overflow: "hidden",
    },
    progressFill: {
      height: 8,
      borderRadius: 4,
    },
    progressLabel: {
      fontSize: 11,
      color: colors.mutedForeground,
      marginTop: 5,
      textAlign: "right",
    },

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

    boostsCard: {
      marginHorizontal: 16,
      marginBottom: 16,
      backgroundColor: colors.card,
      borderRadius: 20,
      padding: 16,
      borderWidth: 1,
      borderColor: colors.border,
    },
    boostCardTop: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 14,
    },
    boostCardTitle: { fontSize: 16, fontWeight: "800", color: colors.foreground },
    boostCountBadge: {
      paddingHorizontal: 10,
      paddingVertical: 3,
      borderRadius: 12,
      backgroundColor: colors.primary + "20",
    },
    boostCountText: { fontSize: 12, fontWeight: "700", color: colors.primary },
    boostsGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8,
    },
    boostItem: {
      flex: 1,
      minWidth: "45%",
      borderRadius: 14,
      padding: 12,
      borderWidth: 1.5,
      alignItems: "flex-start",
    },
    boostItemTop: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      width: "100%",
      marginBottom: 6,
    },
    boostIcon: {
      width: 36,
      height: 36,
      borderRadius: 10,
      alignItems: "center",
      justifyContent: "center",
    },
    boostCountCircle: {
      width: 24,
      height: 24,
      borderRadius: 12,
      alignItems: "center",
      justifyContent: "center",
    },
    boostCountNum: { fontSize: 12, fontWeight: "900" },
    boostName: { fontSize: 13, fontWeight: "700", color: colors.foreground },
    boostDesc: { fontSize: 11, color: colors.mutedForeground, lineHeight: 15, marginTop: 2 },
    emptyBoosts: {
      alignItems: "center",
      paddingVertical: 20,
      gap: 6,
    },
    emptyBoostsText: { fontSize: 14, color: colors.mutedForeground, textAlign: "center" },

    weeklyCard: {
      marginHorizontal: 16,
      marginBottom: 16,
      borderRadius: 20,
      padding: 18,
      borderWidth: 1.5,
    },
    weeklyTitle: { fontSize: 16, fontWeight: "800", marginBottom: 12 },
    weeklyRow: { flexDirection: "row", gap: 10, marginBottom: 12 },
    weeklyPlayer: {
      flex: 1,
      borderRadius: 14,
      padding: 12,
      alignItems: "center",
    },
    weeklyPlayerName: { fontSize: 11, fontWeight: "700", marginBottom: 4 },
    weeklyPlayerStreak: { fontSize: 22, fontWeight: "900" },
    weeklyPlayerLabel: { fontSize: 10, fontWeight: "600" },
    weeklyProgress: { height: 6, borderRadius: 3, backgroundColor: colors.border, overflow: "hidden", marginBottom: 8 },
    weeklyProgressFill: { height: 6, borderRadius: 3 },
    weeklyStatus: { fontSize: 12, color: colors.mutedForeground, textAlign: "center" },
    claimWeeklyBtn: {
      borderRadius: 12,
      padding: 13,
      alignItems: "center",
      marginTop: 4,
    },
    claimWeeklyBtnText: { fontSize: 14, fontWeight: "800", color: "#ffffff" },

    upcomingCard: {
      marginHorizontal: 16,
      marginBottom: 16,
      backgroundColor: colors.card,
      borderRadius: 20,
      padding: 16,
      borderWidth: 1,
      borderColor: colors.border,
    },
    upcomingRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      paddingVertical: 10,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    upcomingIconBox: {
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: "center",
      justifyContent: "center",
    },
    upcomingLabel: { flex: 1 },
    upcomingName: { fontSize: 14, fontWeight: "700", color: colors.foreground },
    upcomingDay: { fontSize: 12, color: colors.mutedForeground, marginTop: 2 },
    upcomingDaysLeft: {
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 10,
    },
    upcomingDaysLeftText: { fontSize: 12, fontWeight: "800" },
    noUpcoming: { paddingVertical: 16, alignItems: "center" },
    noUpcomingText: { fontSize: 14, color: colors.mutedForeground },

    categoryScroll: { marginBottom: 12 },
    categoryRow: { flexDirection: "row", paddingHorizontal: 16, gap: 8 },
    categoryChip: {
      paddingHorizontal: 14,
      paddingVertical: 7,
      borderRadius: 20,
      borderWidth: 1.5,
    },
    categoryText: { fontSize: 13, fontWeight: "700" },

    themeGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      paddingHorizontal: 12,
      gap: 10,
      marginBottom: 16,
    },
    themeCard: {
      width: "47.5%",
      borderRadius: 18,
      padding: 14,
      borderWidth: 2,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 8,
      elevation: 2,
    },
    themeCardTop: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 10,
    },
    themeEmoji: { fontSize: 24 },
    themeStatus: {
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 8,
    },
    themeStatusText: { fontSize: 10, fontWeight: "800", textTransform: "uppercase", letterSpacing: 0.5 },
    themePreviewRow: { flexDirection: "row", gap: 5, marginBottom: 10 },
    themePreviewDot: {
      width: 22,
      height: 22,
      borderRadius: 11,
      borderWidth: 1.5,
      borderColor: "rgba(0,0,0,0.1)",
    },
    themeName: { fontSize: 14, fontWeight: "800" },
    themeDesc: { fontSize: 11, marginTop: 2 },
    themeUnlockNote: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      marginTop: 8,
      paddingTop: 8,
      borderTopWidth: 1,
    },
    themeUnlockText: { fontSize: 11, fontWeight: "600" },
    nearUnlockBadge: {
      paddingHorizontal: 7,
      paddingVertical: 2,
      borderRadius: 8,
      marginLeft: "auto",
    },
    nearUnlockText: { fontSize: 10, fontWeight: "800" },

    quickThemeCard: {
      marginHorizontal: 16,
      marginBottom: 16,
      backgroundColor: colors.card,
      borderRadius: 20,
      padding: 16,
      borderWidth: 1,
      borderColor: colors.border,
    },
    quickThemeHeader: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 16,
    },
    quickThemeTitle: {
      fontSize: 17,
      fontWeight: "800",
      color: colors.foreground,
    },
    quickThemeSubtitle: {
      fontSize: 12,
      color: colors.mutedForeground,
      marginTop: 2,
      fontWeight: "600",
    },
    quickThemeDots: {
      flexDirection: "row",
      gap: 5,
    },
    quickThemePreviewDot: {
      width: 18,
      height: 18,
      borderRadius: 9,
    },
    quickThemeRow: {
      flexDirection: "row",
      gap: 10,
      paddingBottom: 4,
    },
    quickThemeSwatch: {
      alignItems: "center",
      gap: 4,
      borderRadius: 16,
      padding: 4,
      borderWidth: 2,
      borderColor: "transparent",
    },
    quickThemeSwatchInner: {
      width: 44,
      height: 44,
      borderRadius: 14,
      alignItems: "center",
      justifyContent: "center",
    },
    quickThemeSwatchLabel: {
      fontSize: 16,
    },
  });

  const filteredThemes =
    activeCategory === "All"
      ? ALL_THEMES
      : ALL_THEMES.filter((t) => t.category === activeCategory);

  return (
    <View style={styles.container}>
      <RewardPopup
        reward={pendingReward}
        onClaim={(day) => {
          claimReward(day);
          setPendingReward(null);
        }}
      />

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + webBottomPad + 40 }}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>Profile, themes & rewards</Text>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileTop}>
            <View style={styles.avatarWrapper}>
              <View style={[styles.avatar, { backgroundColor: level.color + "20", borderColor: level.color + "60" }]}>
                <Text style={styles.avatarText}>🏆</Text>
              </View>
            </View>
            <View style={styles.profileRight}>
              <Text style={styles.username}>FocusLock User</Text>
              <View style={styles.titleBadge}>
                <Feather name={level.icon as any} size={13} color={level.color} />
                <Text style={[styles.titleText, { color: level.color }]}>{userTitle}</Text>
              </View>
              <View style={styles.streakRow}>
                <Text style={styles.streakText}>🔥</Text>
                <Text style={[styles.streakText, { color: colors.warning }]}>{streak}</Text>
                <Text style={styles.streakLabel}>day streak</Text>
              </View>
            </View>
          </View>

          <View style={styles.levelSection}>
            <View style={styles.levelRow}>
              <View style={[styles.levelBadge, { backgroundColor: level.color + "15" }]}>
                <Feather name={level.icon as any} size={13} color={level.color} />
                <Text style={[styles.levelText, { color: level.color }]}>{level.name}</Text>
              </View>
              {nextLevel && (
                <Text style={styles.nextLevelText}>{nextLevel.name} →</Text>
              )}
            </View>
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  {
                    backgroundColor: level.color,
                    width: `${Math.min(levelProgress * 100, 100)}%`,
                  },
                ]}
              />
            </View>
            <Text style={styles.progressLabel}>
              {nextLevel
                ? `${streak - level.minStreak}/${nextLevel.minStreak - level.minStreak} days`
                : "Max level reached!"}
            </Text>
          </View>
        </View>

        {/* Boosts Section */}
        <Text style={styles.sectionLabel}>
          Your Boosts {totalBoosts > 0 && `· ${totalBoosts} available`}
        </Text>
        <View style={styles.boostsCard}>
          <View style={styles.boostCardTop}>
            <Text style={styles.boostCardTitle}>Power-Ups</Text>
            {totalBoosts > 0 && (
              <View style={styles.boostCountBadge}>
                <Text style={styles.boostCountText}>{totalBoosts} total</Text>
              </View>
            )}
          </View>

          {hasBoosts ? (
            <View style={styles.boostsGrid}>
              {(Object.keys(BOOST_INFO) as BoostType[]).map((type) => {
                const info = BOOST_INFO[type];
                const count = boosts[type];
                if (count === 0) return null;
                return (
                  <TouchableOpacity
                    key={type}
                    style={[
                      styles.boostItem,
                      { backgroundColor: info.color + "10", borderColor: info.color + "30" },
                    ]}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      useBoost(type);
                    }}
                  >
                    <View style={styles.boostItemTop}>
                      <View style={[styles.boostIcon, { backgroundColor: info.color + "25" }]}>
                        <Feather name={info.icon as any} size={18} color={info.color} />
                      </View>
                      <View style={[styles.boostCountCircle, { backgroundColor: info.color }]}>
                        <Text style={[styles.boostCountNum, { color: "#fff" }]}>{count}</Text>
                      </View>
                    </View>
                    <Text style={styles.boostName}>{info.name}</Text>
                    <Text style={styles.boostDesc}>{info.description}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          ) : (
            <View style={styles.emptyBoosts}>
              <Text style={{ fontSize: 28 }}>🎁</Text>
              <Text style={styles.emptyBoostsText}>
                Complete streaks to earn power-ups{"\n"}and unlock new abilities
              </Text>
            </View>
          )}
        </View>

        {/* Weekly Competition */}
        <Text style={styles.sectionLabel}>Weekly Competition</Text>
        <View
          style={[
            styles.weeklyCard,
            {
              backgroundColor: weeklyCompetition.pendingReward
                ? colors.success + "10"
                : colors.card,
              borderColor: weeklyCompetition.pendingReward
                ? colors.success + "40"
                : colors.border,
            },
          ]}
        >
          <Text style={[styles.weeklyTitle, { color: colors.foreground }]}>
            {weeklyCompetition.pendingReward ? "🎉 You won this week!" : "7-Day Competition"}
          </Text>
          <View style={styles.weeklyRow}>
            <View
              style={[
                styles.weeklyPlayer,
                { backgroundColor: colors.primary + "15" },
              ]}
            >
              <Text style={[styles.weeklyPlayerName, { color: colors.primary }]}>YOU</Text>
              <Text style={[styles.weeklyPlayerStreak, { color: colors.foreground }]}>{streak}</Text>
              <Text style={[styles.weeklyPlayerLabel, { color: colors.mutedForeground }]}>days</Text>
            </View>
            <View style={{ alignItems: "center", justifyContent: "center", paddingHorizontal: 4 }}>
              <Text style={{ fontSize: 18, fontWeight: "900", color: colors.mutedForeground }}>vs</Text>
            </View>
            <View
              style={[
                styles.weeklyPlayer,
                { backgroundColor: colors.secondary },
              ]}
            >
              <Text style={[styles.weeklyPlayerName, { color: colors.mutedForeground }]}>
                {friends.length > 0 ? "BEST FRIEND" : "RIVAL"}
              </Text>
              <Text style={[styles.weeklyPlayerStreak, { color: colors.foreground }]}>
                {maxFriendStreak}
              </Text>
              <Text style={[styles.weeklyPlayerLabel, { color: colors.mutedForeground }]}>days</Text>
            </View>
          </View>
          <View style={styles.weeklyProgress}>
            <View
              style={[
                styles.weeklyProgressFill,
                {
                  backgroundColor: colors.primary,
                  width: `${(weekDaysIn / 7) * 100}%`,
                },
              ]}
            />
          </View>
          <Text style={styles.weeklyStatus}>
            {weekDaysIn >= 7
              ? "Week complete"
              : `Day ${weekDaysIn} of 7 · ${7 - weekDaysIn} days left`}
          </Text>
          {weeklyCompetition.pendingReward && (
            <TouchableOpacity
              style={[styles.claimWeeklyBtn, { backgroundColor: colors.success, marginTop: 12 }]}
              onPress={() => {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                claimWeeklyReward();
              }}
            >
              <Text style={styles.claimWeeklyBtnText}>🎁 Claim Weekly Reward (Surprise!)</Text>
            </TouchableOpacity>
          )}
          {!weeklyCompetition.pendingReward && (
            <View style={{ marginTop: 10, padding: 10, backgroundColor: colors.muted, borderRadius: 10, alignItems: "center" }}>
              <Text style={{ fontSize: 12, color: colors.mutedForeground, fontWeight: "600" }}>
                Weekly reward: Surprise Boost 🎁
              </Text>
              <Text style={{ fontSize: 11, color: colors.mutedForeground, marginTop: 2 }}>
                {streak > maxFriendStreak ? "You're in the lead!" : "Catch up to win!"}
              </Text>
            </View>
          )}
        </View>

        {/* Upcoming Rewards */}
        <Text style={styles.sectionLabel}>Upcoming Rewards</Text>
        <View style={styles.upcomingCard}>
          {upcomingPreview.length > 0 ? (
            upcomingPreview.map((r, i) => {
              const daysLeft = Math.max(0, r.day - streak);
              const tierColors: Record<string, string> = {
                short: "#22c55e",
                medium: "#3b82f6",
                long: "#8b5cf6",
                rare: "#f59e0b",
              };
              const tc = tierColors[r.tier];
              return (
                <View key={r.day} style={[styles.upcomingRow, i === upcomingPreview.length - 1 && { borderBottomWidth: 0 }]}>
                  <View style={[styles.upcomingIconBox, { backgroundColor: tc + "20" }]}>
                    <Text style={{ fontSize: 20 }}>🎁</Text>
                  </View>
                  <View style={styles.upcomingLabel}>
                    <Text style={styles.upcomingName}>
                      {daysLeft === 0 ? r.label : "Mystery Reward"}
                    </Text>
                    <Text style={styles.upcomingDay}>
                      {daysLeft === 0
                        ? "Ready to claim!"
                        : `Unlocks at ${r.day}-day streak`}
                    </Text>
                  </View>
                  {daysLeft === 0 ? (
                    <TouchableOpacity
                      style={[styles.upcomingDaysLeft, { backgroundColor: tc }]}
                      onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                        setPendingReward(r);
                      }}
                    >
                      <Text style={[styles.upcomingDaysLeftText, { color: "#fff" }]}>Claim!</Text>
                    </TouchableOpacity>
                  ) : (
                    <View style={[styles.upcomingDaysLeft, { backgroundColor: tc + "20" }]}>
                      <Text style={[styles.upcomingDaysLeftText, { color: tc }]}>
                        {daysLeft}d
                      </Text>
                    </View>
                  )}
                </View>
              );
            })
          ) : (
            <View style={styles.noUpcoming}>
              <Text style={styles.noUpcomingText}>🏆 All rewards claimed!</Text>
            </View>
          )}
        </View>

        {/* Quick Theme Switcher */}
        <Text style={styles.sectionLabel}>Theme</Text>
        <View style={styles.quickThemeCard}>
          <View style={styles.quickThemeHeader}>
            <View>
              <Text style={styles.quickThemeTitle}>
                {ALL_THEMES.find((t) => t.id === themeName)?.emoji}{" "}
                {ALL_THEMES.find((t) => t.id === themeName)?.name ?? "Classic"}
              </Text>
              <Text style={styles.quickThemeSubtitle}>Active theme</Text>
            </View>
            <View style={styles.quickThemeDots}>
              {ALL_THEMES.find((t) => t.id === themeName)?.preview.map((c, i) => (
                <View key={i} style={[styles.quickThemePreviewDot, { backgroundColor: c }]} />
              ))}
            </View>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.quickThemeRow}
          >
            {ALL_THEMES.filter((t) => unlockedThemes.includes(t.id)).map((theme) => {
              const isActive = themeName === theme.id;
              return (
                <TouchableOpacity
                  key={theme.id}
                  style={[styles.quickThemeSwatch, isActive && { borderColor: theme.preview[0], borderWidth: 2.5 }]}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    setTheme(theme.id);
                  }}
                  activeOpacity={0.8}
                >
                  <View style={[styles.quickThemeSwatchInner, { backgroundColor: theme.preview[0] }]}>
                    {isActive && <Feather name="check" size={14} color="#fff" />}
                  </View>
                  <Text style={[styles.quickThemeSwatchLabel, { color: isActive ? colors.foreground : colors.mutedForeground }]}>
                    {theme.emoji}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Theme Store */}
        <Text style={styles.sectionLabel}>Theme Store · {ALL_THEMES.length} themes</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
          contentContainerStyle={styles.categoryRow}
        >
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.categoryChip,
                {
                  backgroundColor:
                    activeCategory === cat ? colors.primary : "transparent",
                  borderColor:
                    activeCategory === cat ? colors.primary : colors.border,
                },
              ]}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setActiveCategory(cat);
              }}
            >
              <Text
                style={[
                  styles.categoryText,
                  {
                    color: activeCategory === cat ? colors.primaryForeground : colors.mutedForeground,
                  },
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.themeGrid}>
          {filteredThemes.map((theme) => {
            const isUnlocked = unlockedThemes.includes(theme.id);
            const isSelected = themeName === theme.id;
            const isDefault = theme.unlockDay === 0;
            const daysLeft = Math.max(0, theme.unlockDay - streak);
            const isNearUnlock = !isUnlocked && daysLeft <= 3;

            const cardBorder = isSelected
              ? theme.preview[0]
              : isNearUnlock
              ? "#f59e0b"
              : colors.border;

            return (
              <TouchableOpacity
                key={theme.id}
                style={[
                  styles.themeCard,
                  {
                    backgroundColor: isSelected
                      ? theme.preview[0] + "14"
                      : isUnlocked
                      ? colors.card
                      : colors.muted,
                    borderColor: cardBorder,
                    borderWidth: isSelected ? 2.5 : 1.5,
                    shadowColor: isSelected ? theme.preview[0] : isNearUnlock ? "#f59e0b" : "#000",
                    shadowOpacity: isSelected ? 0.35 : isNearUnlock ? 0.2 : 0.06,
                    shadowRadius: isSelected ? 14 : 8,
                    elevation: isSelected ? 6 : 2,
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
                activeOpacity={0.8}
              >
                <View style={styles.themeCardTop}>
                  <Text style={styles.themeEmoji}>{theme.emoji}</Text>
                  <View style={{ flexDirection: "row", gap: 4, alignItems: "center" }}>
                    {isSelected ? (
                      <View style={[styles.themeStatus, { backgroundColor: theme.preview[0] + "25" }]}>
                        <Text style={[styles.themeStatusText, { color: theme.preview[0] }]}>Active</Text>
                      </View>
                    ) : isDefault && isUnlocked ? (
                      <View style={[styles.themeStatus, { backgroundColor: colors.success + "20" }]}>
                        <Text style={[styles.themeStatusText, { color: colors.success }]}>Free</Text>
                      </View>
                    ) : isNearUnlock ? (
                      <View style={[styles.themeStatus, { backgroundColor: "#f59e0b20" }]}>
                        <Text style={[styles.themeStatusText, { color: "#f59e0b" }]}>Soon!</Text>
                      </View>
                    ) : !isUnlocked ? (
                      <View style={[styles.themeStatus, { backgroundColor: colors.border }]}>
                        <Text style={[styles.themeStatusText, { color: colors.mutedForeground }]}>
                          Locked
                        </Text>
                      </View>
                    ) : (
                      <View style={[styles.themeStatus, { backgroundColor: colors.secondary }]}>
                        <Text style={[styles.themeStatusText, { color: colors.mutedForeground }]}>
                          Available
                        </Text>
                      </View>
                    )}
                  </View>
                </View>

                {/* Mini preview bar */}
                <View style={{ flexDirection: "row", borderRadius: 8, overflow: "hidden", height: 28, marginBottom: 10, gap: 2 }}>
                  {theme.preview.map((c, i) => (
                    <View
                      key={i}
                      style={{ flex: 1, backgroundColor: c, opacity: isUnlocked ? 1 : 0.5 }}
                    />
                  ))}
                </View>

                <Text style={[styles.themeName, { color: isUnlocked ? colors.foreground : colors.mutedForeground }]}>
                  {theme.name}
                </Text>
                <Text style={[styles.themeDesc, { color: colors.mutedForeground }]}>
                  {theme.description}
                </Text>

                {isSelected && (
                  <View style={[styles.themeUnlockNote, { borderTopColor: theme.preview[0] + "30", marginTop: 8, paddingTop: 8 }]}>
                    <Feather name="check-circle" size={11} color={theme.preview[0]} />
                    <Text style={[styles.themeUnlockText, { color: theme.preview[0] }]}>
                      Currently active
                    </Text>
                  </View>
                )}

                {!isSelected && !isUnlocked && (
                  <View style={[styles.themeUnlockNote, { borderTopColor: colors.border }]}>
                    <Feather name="lock" size={11} color={colors.mutedForeground} />
                    <Text style={[styles.themeUnlockText, { color: colors.mutedForeground }]}>
                      {isNearUnlock ? `${daysLeft} days left!` : `Unlock at ${theme.unlockDay}-day streak`}
                    </Text>
                    {isNearUnlock && (
                      <View style={[styles.nearUnlockBadge, { backgroundColor: "#f59e0b20" }]}>
                        <Text style={[styles.nearUnlockText, { color: "#f59e0b" }]}>🔥</Text>
                      </View>
                    )}
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}
