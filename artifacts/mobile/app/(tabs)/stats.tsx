import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  Alert,
  Image,
  Modal,
  Platform,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ThemeBackground } from "@/components/ThemeBackground";
import { type Friend, useAppContext } from "@/context/AppContext";
import { useLanguage } from "@/context/LanguageContext";
import { useColors } from "@/hooks/useColors";

const LEVELS = [
  { name: "Beginner", minStreak: 0, icon: "star", color: "#94a3b8" },
  { name: "Consistent", minStreak: 7, icon: "zap", color: "#f59e0b" },
  { name: "Discipline Mode", minStreak: 21, icon: "shield", color: "#8b5cf6" },
  { name: "Unstoppable", minStreak: 60, icon: "award", color: "#ef4444" },
];

function getLevel(streak: number) {
  return [...LEVELS].reverse().find((l) => streak >= l.minStreak) ?? LEVELS[0];
}

function getNextLevel(streak: number) {
  return LEVELS.find((l) => streak < l.minStreak);
}

function MonthGrid({ history }: { history: Array<{ date: string; unlocked: boolean }> }) {
  const colors = useColors();
  const days = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split("T")[0];
    const found = history.find((h) => h.date === dateStr);
    days.push({ date: dateStr, status: found ? (found.unlocked ? "success" : "fail") : "inactive" });
  }

  const dotColor = (status: string) => {
    if (status === "success") return { bg: colors.success + "25", text: colors.success };
    if (status === "fail") return { bg: colors.destructive + "20", text: colors.destructive };
    return { bg: colors.muted, text: colors.mutedForeground };
  };

  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 5, padding: 16 }}>
      {days.map((d, i) => {
        const c = dotColor(d.status);
        const day = new Date(d.date + "T00:00:00").getDate();
        return (
          <View key={i} style={{
            width: 28, height: 28, borderRadius: 6,
            alignItems: "center", justifyContent: "center",
            backgroundColor: c.bg,
          }}>
            <Text style={{ fontSize: 9, fontWeight: "700", color: c.text }}>{day}</Text>
          </View>
        );
      })}
    </View>
  );
}

function DuelCard({ myStreak, myAvatar, myName, myPhoto, friend }: {
  myStreak: number; myAvatar: string; myName: string; myPhoto: string | null; friend: Friend;
}) {
  const colors = useColors();
  const diff = myStreak - friend.streak;
  const iAhead = diff > 0;
  const tied = diff === 0;

  return (
    <View style={{
      marginHorizontal: 16,
      marginBottom: 16,
      backgroundColor: colors.card,
      borderRadius: colors.radius + 4,
      borderWidth: 1,
      borderColor: iAhead ? colors.success + "40" : colors.warning + "40",
      overflow: "hidden",
    }}>
      <View style={{
        backgroundColor: iAhead ? colors.success + "12" : tied ? colors.primary + "10" : colors.warning + "12",
        padding: 10,
        alignItems: "center",
      }}>
        <Text style={{ fontSize: 12, fontWeight: "800", color: colors.mutedForeground, textTransform: "uppercase", letterSpacing: 0.6 }}>
          {iAhead ? "You're Winning! 🏆" : tied ? "Tied Match! 🤝" : "Catch Up! ⚡"}
        </Text>
      </View>
      <View style={{ flexDirection: "row", padding: 16, gap: 12, alignItems: "center" }}>
        {/* You */}
        <View style={{ flex: 1, alignItems: "center", gap: 6 }}>
          <View style={{
            width: 52, height: 52, borderRadius: 26,
            backgroundColor: colors.primary + "20",
            alignItems: "center", justifyContent: "center",
            borderWidth: 2,
            borderColor: iAhead ? colors.success : colors.primary + "40",
          }}>
            {myPhoto ? (
              <Image source={{ uri: myPhoto }} style={{ width: 50, height: 50, borderRadius: 25 }} />
            ) : (
              <Text style={{ fontSize: 26 }}>{myAvatar}</Text>
            )}
          </View>
          <Text style={{ fontSize: 13, fontWeight: "800", color: colors.foreground }}>{myName}</Text>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
            <Text style={{ fontSize: 22 }}>🔥</Text>
            <Text style={{ fontSize: 28, fontWeight: "900", color: colors.foreground }}>{myStreak}</Text>
          </View>
          <Text style={{ fontSize: 10, color: colors.mutedForeground, fontWeight: "600" }}>day streak</Text>
        </View>

        {/* VS */}
        <View style={{ alignItems: "center", gap: 4 }}>
          <Text style={{ fontSize: 20, fontWeight: "900", color: colors.mutedForeground }}>VS</Text>
          {Math.abs(diff) > 0 && (
            <View style={{
              backgroundColor: iAhead ? colors.success + "20" : colors.warning + "20",
              paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10,
            }}>
              <Text style={{
                fontSize: 11, fontWeight: "800",
                color: iAhead ? colors.success : colors.warning,
              }}>
                {iAhead ? `+${diff}` : `${diff}`}
              </Text>
            </View>
          )}
        </View>

        {/* Friend */}
        <View style={{ flex: 1, alignItems: "center", gap: 6 }}>
          <View style={{
            width: 52, height: 52, borderRadius: 26,
            backgroundColor: colors.secondary,
            alignItems: "center", justifyContent: "center",
            borderWidth: 2,
            borderColor: !iAhead && !tied ? colors.warning : colors.border,
          }}>
            <Text style={{ fontSize: 26 }}>{friend.avatar}</Text>
          </View>
          <Text style={{ fontSize: 13, fontWeight: "800", color: colors.foreground }}>{friend.name}</Text>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
            <Text style={{ fontSize: 22 }}>🔥</Text>
            <Text style={{ fontSize: 28, fontWeight: "900", color: colors.foreground }}>{friend.streak}</Text>
          </View>
          <Text style={{ fontSize: 10, color: colors.mutedForeground, fontWeight: "600" }}>day streak</Text>
        </View>
      </View>
    </View>
  );
}

export default function StatsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { t } = useLanguage();
  const {
    streak, history, tasks, friends, scheduledRewards,
    addFriend, removeFriend, totalTasksEver, claimWeeklyReward,
    weeklyCompetition, userName, userAvatar, userPhoto, inviteCode,
  } = useAppContext();
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [friendName, setFriendName] = useState("");

  const webTopPad = Platform.OS === "web" ? 67 : 0;
  const webBottomPad = Platform.OS === "web" ? 34 : 0;

  const level = getLevel(streak);
  const nextLevel = getNextLevel(streak);
  const unlockedThisWeek = history.filter((d) => {
    const date = new Date(d.date + "T00:00:00");
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return date >= weekAgo && d.unlocked;
  }).length;
  const completedToday = tasks.filter((t) => t.completed).length;

  const screenTimeMins = Math.max(90, 420 - unlockedThisWeek * 55);
  const screenTimeHrs = Math.floor(screenTimeMins / 60);
  const screenTimeMinsRem = screenTimeMins % 60;
  const screenTimeStr = `${screenTimeHrs}h ${screenTimeMinsRem}m`;

  const nextReward = scheduledRewards.find((r) => !r.claimed);
  const daysToNextReward = nextReward ? nextReward.day - streak : null;

  const topFriend = friends.length > 0
    ? [...friends].sort((a, b) => b.streak - a.streak)[0]
    : null;

  const leaderboard = [
    { id: "me", name: userName, streak, avatar: userAvatar, isMe: true },
    ...friends.map((f) => ({ ...f, isMe: false })),
  ].sort((a, b) => b.streak - a.streak);

  // Weekly competition
  const weekStart = weeklyCompetition?.weekStartDate
    ? new Date(weeklyCompetition.weekStartDate)
    : new Date();
  const daysSinceWeekStart = Math.floor(
    (Date.now() - weekStart.getTime()) / (1000 * 60 * 60 * 24),
  );
  const daysLeftInWeek = Math.max(0, 7 - daysSinceWeekStart);

  const handleAddFriend = () => {
    const name = friendName.trim();
    if (!name) {
      Alert.alert("Name required", "Please enter your friend's name.");
      return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    const simulatedStreak = Math.max(0, streak - Math.floor(Math.random() * 4));
    addFriend(name, simulatedStreak);
    setFriendName("");
    setShowAddFriend(false);
  };

  const shareInvite = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    try {
      await Share.share({
        message: `Join me on FocusLock! 🔥 Let's build discipline together. Use my invite code: ${inviteCode} — download FocusLock and add it to compete with me.`,
        title: "FocusLock Invite",
      });
    } catch (_e) {}
  };

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    header: {
      paddingTop: insets.top + webTopPad + 12,
      paddingHorizontal: 20,
      paddingBottom: 16,
    },
    title: { fontSize: 28, fontWeight: "900", color: colors.foreground },
    subtitle: { fontSize: 13, color: colors.mutedForeground, marginTop: 4 },
    streakHero: {
      marginHorizontal: 16,
      marginBottom: 16,
      borderRadius: colors.radius + 4,
      padding: 20,
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.07,
      shadowRadius: 12,
      elevation: 4,
      flexDirection: "row",
      alignItems: "center",
      gap: 20,
      overflow: "hidden",
    },
    streakLeft: { alignItems: "center", justifyContent: "center", gap: 2 },
    streakEmoji: { fontSize: 36 },
    streakNum: { fontSize: 64, fontWeight: "900", color: colors.foreground, lineHeight: 68 },
    streakLabel: { fontSize: 13, color: colors.mutedForeground, fontWeight: "600" },
    streakRight: { flex: 1 },
    streakTitle: { fontSize: 20, fontWeight: "800", color: colors.foreground },
    streakSub: { fontSize: 13, color: colors.mutedForeground, marginTop: 2, marginBottom: 12 },
    levelBadge: {
      flexDirection: "row", alignItems: "center", gap: 6,
      paddingHorizontal: 12, paddingVertical: 5, borderRadius: 16,
      marginBottom: 8, alignSelf: "flex-start", borderWidth: 1,
    },
    levelText: { fontSize: 13, fontWeight: "800" },
    xpBarBg: { height: 6, backgroundColor: colors.border, borderRadius: 3, overflow: "hidden" },
    xpBarFill: { height: 6, borderRadius: 3, backgroundColor: colors.primary },
    xpLabel: { fontSize: 11, color: colors.mutedForeground, marginTop: 4, fontWeight: "600" },
    statsGrid: {
      flexDirection: "row", flexWrap: "wrap",
      marginHorizontal: 10, marginBottom: 16, gap: 8,
    },
    statCard: {
      flex: 1, minWidth: "28%",
      backgroundColor: colors.card, borderRadius: colors.radius,
      padding: 14, alignItems: "center",
      borderWidth: 1, borderColor: colors.border,
    },
    statValue: { fontSize: 22, fontWeight: "900", color: colors.foreground, marginTop: 6 },
    statLabel: { fontSize: 10, color: colors.mutedForeground, textAlign: "center", marginTop: 3, fontWeight: "600" },
    sectionLabel: {
      paddingHorizontal: 20, paddingBottom: 10, paddingTop: 4,
      fontSize: 12, fontWeight: "700", color: colors.mutedForeground,
      textTransform: "uppercase", letterSpacing: 0.8,
    },
    monthCard: {
      marginHorizontal: 16, backgroundColor: colors.card,
      borderRadius: 18, borderWidth: 1, borderColor: colors.border,
      marginBottom: 16, overflow: "hidden",
    },
    inviteCard: {
      marginHorizontal: 16, marginBottom: 16,
      backgroundColor: colors.card,
      borderRadius: colors.radius + 4,
      borderWidth: 1, borderColor: colors.primary + "30",
      padding: 16,
    },
    inviteRow: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 10 },
    codeBox: {
      flex: 1, backgroundColor: colors.primary + "12",
      borderRadius: 12, paddingVertical: 12,
      alignItems: "center", justifyContent: "center",
      borderWidth: 1.5, borderColor: colors.primary + "30",
    },
    codeText: { fontSize: 26, fontWeight: "900", color: colors.primary, letterSpacing: 4 },
    shareBtn: {
      backgroundColor: colors.primary, borderRadius: 14,
      paddingHorizontal: 18, paddingVertical: 12,
      flexDirection: "row", alignItems: "center", gap: 8,
    },
    shareBtnText: { color: colors.primaryForeground, fontWeight: "800", fontSize: 15 },
    weeklyCard: {
      marginHorizontal: 16, marginBottom: 16,
      backgroundColor: colors.card,
      borderRadius: colors.radius + 4,
      borderWidth: 1, borderColor: colors.warning + "35",
      padding: 16,
    },
    weeklyRow: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 8 },
    weekBar: { flex: 1, height: 8, backgroundColor: colors.border, borderRadius: 4, overflow: "hidden" },
    weekBarFill: { height: 8, borderRadius: 4, backgroundColor: colors.warning },
    addFriendBtn: {
      marginHorizontal: 16, marginBottom: 16,
      borderRadius: colors.radius, padding: 14,
      flexDirection: "row", alignItems: "center",
      justifyContent: "center", gap: 8,
      backgroundColor: colors.secondary,
      borderWidth: 1.5, borderColor: colors.border, borderStyle: "dashed",
    },
    addFriendBtnText: { fontSize: 15, fontWeight: "700", color: colors.primary },
    leaderRow: {
      flexDirection: "row", alignItems: "center",
      padding: 14, marginHorizontal: 16, marginBottom: 6,
      backgroundColor: colors.card, borderRadius: colors.radius,
      borderWidth: 1, borderColor: colors.border, gap: 12,
    },
    rankNum: { fontSize: 16, fontWeight: "900", color: colors.mutedForeground, width: 22 },
    avatarCircle: {
      width: 40, height: 40, borderRadius: 20,
      backgroundColor: colors.secondary,
      alignItems: "center", justifyContent: "center",
    },
    leaderName: { flex: 1, fontSize: 15, fontWeight: "700", color: colors.foreground },
    leaderStreak: { fontSize: 14, color: colors.mutedForeground },
    overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.45)", justifyContent: "flex-end" },
    sheet: {
      backgroundColor: colors.card,
      borderTopLeftRadius: 28, borderTopRightRadius: 28,
      padding: 24, paddingBottom: insets.bottom + 24,
    },
    sheetTitle: { fontSize: 20, fontWeight: "800", color: colors.foreground, marginBottom: 6 },
    sheetSub: { fontSize: 13, color: colors.mutedForeground, marginBottom: 20, lineHeight: 20 },
    input: {
      borderWidth: 1.5, borderColor: colors.border,
      borderRadius: colors.radius, padding: 14,
      fontSize: 16, color: colors.foreground,
      backgroundColor: colors.background, marginBottom: 12,
    },
    sheetBtn: {
      backgroundColor: colors.primary, borderRadius: colors.radius,
      padding: 15, alignItems: "center", marginTop: 4,
    },
    sheetBtnText: { color: colors.primaryForeground, fontWeight: "700", fontSize: 16 },
  });

  return (
    <View style={styles.container}>
      <ThemeBackground />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + webBottomPad + 80 }}
      >
        <View style={styles.header}>
          <Text style={styles.title}>{t.progress_screen}</Text>
          <Text style={styles.subtitle}>{t.track_discipline}</Text>
        </View>

        {/* ── Streak Hero ─────────────────────────── */}
        {streak === 0 ? (
          <View style={[styles.streakHero, { flexDirection: "column", alignItems: "center", paddingVertical: 32 }]}>
            <Text style={{ fontSize: 48 }}>🔥</Text>
            <Text style={[styles.streakTitle, { marginTop: 10, textAlign: "center" }]}>
              Start your first streak today
            </Text>
            <Text style={{ fontSize: 13, color: colors.mutedForeground, textAlign: "center", marginTop: 6, lineHeight: 20 }}>
              Complete all tasks to build your streak and unlock rewards
            </Text>
          </View>
        ) : (
          <View style={styles.streakHero}>
            <View style={styles.streakLeft}>
              <Text style={styles.streakEmoji}>🔥</Text>
              <Text style={styles.streakNum}>{streak}</Text>
              <Text style={styles.streakLabel}>Day{"\n"}Streak</Text>
            </View>
            <View style={styles.streakRight}>
              <Text style={styles.streakTitle}>
                {streak >= 21 ? "Unstoppable! 💪" : streak >= 7 ? "On fire! ⚡" : "You're doing great! 🎯"}
              </Text>
              <Text style={styles.streakSub}>
                {streak >= 21 ? "Discipline Mode activated" : streak >= 7 ? "Keep the momentum going" : "Keep your streak alive 🔥"}
              </Text>
              <View style={[styles.levelBadge, { borderColor: level.color + "40", backgroundColor: level.color + "12" }]}>
                <Feather name={level.icon as keyof typeof Feather.glyphMap} size={12} color={level.color} />
                <Text style={[styles.levelText, { color: level.color }]}>{level.name}</Text>
              </View>
              {nextLevel && (() => {
                const progress = (streak - level.minStreak) / (nextLevel.minStreak - level.minStreak);
                const xpCurrent = Math.round(progress * 500);
                return (
                  <>
                    <View style={styles.xpBarBg}>
                      <View style={[styles.xpBarFill, { width: `${Math.round(progress * 100)}%` }]} />
                    </View>
                    <Text style={styles.xpLabel}>{xpCurrent} / 500 XP → {nextLevel.name}</Text>
                  </>
                );
              })()}
              {daysToNextReward !== null && daysToNextReward > 0 && (
                <View style={{ flexDirection: "row", alignItems: "center", gap: 6, marginTop: 8,
                  backgroundColor: colors.warning + "15", paddingHorizontal: 12, paddingVertical: 6,
                  borderRadius: 16, alignSelf: "flex-start" }}>
                  <Feather name="gift" size={12} color={colors.warning} />
                  <Text style={{ fontSize: 12, color: colors.warning, fontWeight: "700" }}>
                    Reward in {daysToNextReward}d
                  </Text>
                </View>
              )}
            </View>
          </View>
        )}

        {/* ── Stats Grid ──────────────────────────── */}
        <View style={styles.statsGrid}>
          {[
            { icon: "check-circle", value: `${completedToday}`, label: t.done_today, color: colors.primary },
            { icon: "unlock", value: `${unlockedThisWeek}`, label: t.unlocked_this_week, color: colors.success },
            { icon: "list", value: `${totalTasksEver}`, label: t.total_tasks_done, color: colors.accent },
            { icon: "monitor", value: screenTimeStr, label: "Screen Time", color: colors.warning },
          ].map((s) => (
            <View key={s.label} style={styles.statCard}>
              <Feather name={s.icon as keyof typeof Feather.glyphMap} size={20} color={s.color} />
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* ── 30-Day History ──────────────────────── */}
        <Text style={styles.sectionLabel}>{t.history_30}</Text>
        <View style={styles.monthCard}>
          <MonthGrid history={history} />
          <View style={{ flexDirection: "row", paddingHorizontal: 16, paddingBottom: 12, gap: 16 }}>
            {[
              { color: colors.success + "40", label: "Unlocked" },
              { color: colors.destructive + "40", label: "Missed" },
              { color: colors.muted, label: "No data" },
            ].map((item) => (
              <View key={item.label} style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
                <View style={{ width: 10, height: 10, borderRadius: 3, backgroundColor: item.color }} />
                <Text style={{ fontSize: 11, color: colors.mutedForeground, fontWeight: "500" }}>{item.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* ── You vs Friend duel (when friends exist) ── */}
        {topFriend && (
          <>
            <Text style={styles.sectionLabel}>HEAD-TO-HEAD</Text>
            <DuelCard
              myStreak={streak}
              myAvatar={userAvatar}
              myName={userName}
              myPhoto={userPhoto}
              friend={topFriend}
            />
          </>
        )}

        {/* ── Weekly Competition ──────────────────── */}
        {friends.length > 0 && (
          <>
            <Text style={styles.sectionLabel}>WEEKLY COMPETITION</Text>
            <View style={styles.weeklyCard}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                <Text style={{ fontSize: 24 }}>🏅</Text>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 15, fontWeight: "800", color: colors.foreground }}>
                    Week Challenge
                  </Text>
                  <Text style={{ fontSize: 12, color: colors.mutedForeground, marginTop: 2 }}>
                    {daysLeftInWeek} days left · Resets every Monday
                  </Text>
                </View>
                {weeklyCompetition?.pendingReward && (
                  <TouchableOpacity
                    style={{ backgroundColor: colors.warning, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 7 }}
                    onPress={() => {
                      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                      claimWeeklyReward();
                    }}
                  >
                    <Text style={{ color: "#fff", fontWeight: "800", fontSize: 13 }}>Claim 🎁</Text>
                  </TouchableOpacity>
                )}
              </View>
              <View style={styles.weeklyRow}>
                <View style={styles.weekBar}>
                  <View style={[styles.weekBarFill, { width: `${((7 - daysLeftInWeek) / 7) * 100}%` }]} />
                </View>
                <Text style={{ fontSize: 12, color: colors.warning, fontWeight: "700" }}>
                  {7 - daysLeftInWeek}/7d
                </Text>
              </View>
              {weeklyCompetition?.lastWinner && (
                <Text style={{ fontSize: 12, color: colors.mutedForeground, marginTop: 8 }}>
                  Last week: {weeklyCompetition.lastWinner === "you" ? "You won 🏆" : `${friends[0]?.name ?? "Friend"} won`}
                </Text>
              )}
            </View>
          </>
        )}

        {/* ── Invite / Friend Code ────────────────── */}
        <Text style={styles.sectionLabel}>INVITE FRIENDS</Text>
        <View style={styles.inviteCard}>
          <Text style={{ fontSize: 14, fontWeight: "700", color: colors.foreground }}>Your invite code</Text>
          <Text style={{ fontSize: 12, color: colors.mutedForeground, marginTop: 3 }}>
            Share this with a friend to compete together
          </Text>
          <View style={styles.inviteRow}>
            <View style={styles.codeBox}>
              <Text style={styles.codeText}>{inviteCode || "······"}</Text>
            </View>
            <TouchableOpacity style={styles.shareBtn} onPress={shareInvite}>
              <Feather name="share-2" size={17} color="#fff" />
              <Text style={styles.shareBtnText}>Share</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ── Leaderboard ─────────────────────────── */}
        <Text style={styles.sectionLabel}>{t.friends}</Text>
        {friends.length > 0
          ? leaderboard.map((entry, i) => (
              <View key={entry.id} style={[styles.leaderRow,
                entry.isMe && { borderColor: colors.primary + "40", backgroundColor: colors.primary + "08" }]}>
                <Text style={[styles.rankNum, i === 0 && { color: colors.warning }]}>
                  {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `${i + 1}`}
                </Text>
                <View style={styles.avatarCircle}>
                  {entry.isMe && userPhoto ? (
                    <Image source={{ uri: userPhoto }} style={{ width: 38, height: 38, borderRadius: 19 }} />
                  ) : (
                    <Text style={{ fontSize: 20 }}>{entry.avatar}</Text>
                  )}
                </View>
                <Text style={[styles.leaderName, entry.isMe && { color: colors.primary }]}>
                  {entry.name}{entry.isMe ? " (You)" : ""}
                </Text>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                  <Feather name="zap" size={14} color={colors.warning} />
                  <Text style={styles.leaderStreak}>{entry.streak}</Text>
                </View>
                {!entry.isMe && (
                  <TouchableOpacity
                    onPress={() => removeFriend(entry.id)}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  >
                    <Feather name="x" size={15} color={colors.mutedForeground} />
                  </TouchableOpacity>
                )}
              </View>
            ))
          : (
            <View style={{ paddingHorizontal: 20, paddingTop: 4, paddingBottom: 8 }}>
              <Text style={{ fontSize: 14, color: colors.mutedForeground, textAlign: "center" }}>
                Share your invite code above to add friends and compete!
              </Text>
            </View>
          )}

        <TouchableOpacity
          style={styles.addFriendBtn}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            setShowAddFriend(true);
          }}
        >
          <Feather name="user-plus" size={18} color={colors.primary} />
          <Text style={styles.addFriendBtnText}>{t.add_friend}</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* ── Add Friend Sheet ─────────────────────── */}
      <Modal
        visible={showAddFriend}
        transparent
        animationType="slide"
        onRequestClose={() => setShowAddFriend(false)}
      >
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={() => setShowAddFriend(false)}
        >
          <TouchableOpacity activeOpacity={1}>
            <View style={styles.sheet}>
              <Text style={styles.sheetTitle}>Add a Friend</Text>
              <Text style={styles.sheetSub}>
                Ask your friend for their invite code, or simply add them by name. Their streak will sync automatically once they join.
              </Text>
              <TextInput
                style={styles.input}
                placeholder="Friend's name"
                placeholderTextColor={colors.mutedForeground}
                value={friendName}
                onChangeText={setFriendName}
                autoFocus
                returnKeyType="done"
                onSubmitEditing={handleAddFriend}
              />
              <TouchableOpacity style={styles.sheetBtn} onPress={handleAddFriend}>
                <Text style={styles.sheetBtnText}>Add to Leaderboard</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}
