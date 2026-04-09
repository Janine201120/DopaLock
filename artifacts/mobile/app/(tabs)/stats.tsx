import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  Alert,
  FlatList,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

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

  const styles = StyleSheet.create({
    container: { flexDirection: "row", flexWrap: "wrap", gap: 5, padding: 16 },
    dot: {
      width: 28,
      height: 28,
      borderRadius: 6,
      alignItems: "center",
      justifyContent: "center",
    },
    dotLabel: { fontSize: 9, fontWeight: "700" },
  });

  const dotColor = (status: string) => {
    if (status === "success") return { bg: colors.success + "25", text: colors.success };
    if (status === "fail") return { bg: colors.destructive + "20", text: colors.destructive };
    return { bg: colors.muted, text: colors.mutedForeground };
  };

  return (
    <View style={styles.container}>
      {days.map((d, i) => {
        const c = dotColor(d.status);
        const day = new Date(d.date + "T00:00:00").getDate();
        return (
          <View key={i} style={[styles.dot, { backgroundColor: c.bg }]}>
            <Text style={[styles.dotLabel, { color: c.text }]}>{day}</Text>
          </View>
        );
      })}
    </View>
  );
}

function FriendRow({ friend, myStreak, onRemove }: { friend: Friend; myStreak: number; onRemove: () => void }) {
  const colors = useColors();
  const isAhead = myStreak > friend.streak;
  const styles = StyleSheet.create({
    row: {
      flexDirection: "row",
      alignItems: "center",
      padding: 14,
      marginHorizontal: 16,
      marginBottom: 8,
      backgroundColor: colors.card,
      borderRadius: colors.radius,
      borderWidth: 1,
      borderColor: colors.border,
      gap: 12,
    },
    avatar: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: colors.secondary,
      alignItems: "center",
      justifyContent: "center",
    },
    avatarText: { fontSize: 22 },
    name: { fontSize: 15, fontWeight: "700", color: colors.foreground },
    streak: { fontSize: 13, color: colors.mutedForeground },
    badge: {
      marginLeft: "auto",
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 12,
      backgroundColor: isAhead ? colors.success + "20" : colors.warning + "20",
    },
    badgeText: {
      fontSize: 12,
      fontWeight: "700",
      color: isAhead ? colors.success : colors.warning,
    },
    removeBtn: { padding: 6, marginLeft: 4 },
  });

  return (
    <View style={styles.row}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{friend.avatar}</Text>
      </View>
      <View>
        <Text style={styles.name}>{friend.name}</Text>
        <Text style={styles.streak}>
          <Feather name="zap" size={11} color={colors.warning} /> {friend.streak} day streak
        </Text>
      </View>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{isAhead ? "You're ahead!" : myStreak === friend.streak ? "Tied!" : "Catch up!"}</Text>
      </View>
      <TouchableOpacity style={styles.removeBtn} onPress={onRemove} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
        <Feather name="x" size={15} color={colors.mutedForeground} />
      </TouchableOpacity>
    </View>
  );
}

export default function StatsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { t } = useLanguage();
  const { streak, history, tasks, friends, scheduledRewards, addFriend, removeFriend, totalTasksEver } = useAppContext();
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [friendName, setFriendName] = useState("");
  const [friendStreak, setFriendStreak] = useState("");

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

  const leaderboard = [
    { id: "me", name: "You", streak, avatar: "🏆", isMe: true },
    ...friends.map((f) => ({ ...f, isMe: false })),
  ].sort((a, b) => b.streak - a.streak);

  const handleAddFriend = () => {
    const name = friendName.trim();
    const s = parseInt(friendStreak, 10);
    if (!name || isNaN(s) || s < 0) {
      Alert.alert("Invalid input", "Please enter a valid name and streak count.");
      return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    addFriend(name, s);
    setFriendName("");
    setFriendStreak("");
    setShowAddFriend(false);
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
    streakLeft: {
      alignItems: "center",
      justifyContent: "center",
      gap: 2,
    },
    streakEmoji: { fontSize: 36 },
    streakNum: { fontSize: 64, fontWeight: "900", color: colors.foreground, lineHeight: 68 },
    streakLabel: { fontSize: 13, color: colors.mutedForeground, fontWeight: "600" },
    streakRight: { flex: 1 },
    streakTitle: { fontSize: 20, fontWeight: "800", color: colors.foreground },
    streakSub: { fontSize: 13, color: colors.mutedForeground, marginTop: 2, marginBottom: 12 },
    levelBadge: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      paddingHorizontal: 12,
      paddingVertical: 5,
      borderRadius: 16,
      marginBottom: 8,
      alignSelf: "flex-start",
      borderWidth: 1,
    },
    levelText: { fontSize: 13, fontWeight: "800" },
    xpBarBg: {
      height: 6,
      backgroundColor: colors.border,
      borderRadius: 3,
      overflow: "hidden",
    },
    xpBarFill: {
      height: 6,
      borderRadius: 3,
      backgroundColor: colors.primary,
    },
    xpLabel: { fontSize: 11, color: colors.mutedForeground, marginTop: 4, fontWeight: "600" },
    nextLevelText: {
      fontSize: 12,
      color: colors.mutedForeground,
      marginTop: 4,
    },
    rewardHint: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      marginTop: 8,
      backgroundColor: colors.warning + "15",
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 16,
      alignSelf: "flex-start",
    },
    rewardHintText: {
      fontSize: 12,
      color: colors.warning,
      fontWeight: "700",
    },
    statsGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      marginHorizontal: 10,
      marginBottom: 16,
      gap: 8,
    },
    statCard: {
      flex: 1,
      minWidth: "28%",
      backgroundColor: colors.card,
      borderRadius: colors.radius,
      padding: 14,
      alignItems: "center",
      borderWidth: 1,
      borderColor: colors.border,
    },
    statValue: { fontSize: 24, fontWeight: "900", color: colors.foreground, marginTop: 6 },
    statLabel: { fontSize: 11, color: colors.mutedForeground, textAlign: "center", marginTop: 3, fontWeight: "600" },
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
    monthCard: {
      marginHorizontal: 16,
      backgroundColor: colors.card,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: colors.border,
      marginBottom: 16,
      overflow: "hidden",
    },
    monthLegend: {
      flexDirection: "row",
      paddingHorizontal: 16,
      paddingBottom: 12,
      gap: 16,
    },
    legendItem: { flexDirection: "row", alignItems: "center", gap: 5 },
    legendDot: { width: 10, height: 10, borderRadius: 3 },
    legendText: { fontSize: 11, color: colors.mutedForeground, fontWeight: "500" },
    addFriendBtn: {
      marginHorizontal: 16,
      marginBottom: 8,
      borderRadius: colors.radius,
      padding: 14,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      backgroundColor: colors.secondary,
      borderWidth: 1.5,
      borderColor: colors.border,
      borderStyle: "dashed",
    },
    addFriendBtnText: { fontSize: 15, fontWeight: "700", color: colors.primary },
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.45)",
      justifyContent: "flex-end",
    },
    sheet: {
      backgroundColor: colors.card,
      borderTopLeftRadius: 28,
      borderTopRightRadius: 28,
      padding: 24,
      paddingBottom: insets.bottom + 24,
    },
    sheetTitle: { fontSize: 20, fontWeight: "800", color: colors.foreground, marginBottom: 20 },
    input: {
      borderWidth: 1.5,
      borderColor: colors.border,
      borderRadius: colors.radius,
      padding: 14,
      fontSize: 16,
      color: colors.foreground,
      backgroundColor: colors.background,
      marginBottom: 12,
    },
    sheetBtn: {
      backgroundColor: colors.primary,
      borderRadius: colors.radius,
      padding: 15,
      alignItems: "center",
      marginTop: 4,
    },
    sheetBtnText: { color: colors.primaryForeground, fontWeight: "700", fontSize: 16 },
    emptyFriends: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 8 },
    emptyFriendsText: { fontSize: 14, color: colors.mutedForeground, textAlign: "center" },
    leaderRow: {
      flexDirection: "row",
      alignItems: "center",
      padding: 14,
      marginHorizontal: 16,
      marginBottom: 6,
      backgroundColor: colors.card,
      borderRadius: colors.radius,
      borderWidth: 1,
      borderColor: colors.border,
      gap: 12,
    },
    rankNum: { fontSize: 16, fontWeight: "900", color: colors.mutedForeground, width: 22 },
    avatar: {
      width: 40, height: 40, borderRadius: 20,
      backgroundColor: colors.secondary,
      alignItems: "center", justifyContent: "center",
    },
    avatarText: { fontSize: 20 },
    leaderName: { flex: 1, fontSize: 15, fontWeight: "700", color: colors.foreground },
    leaderStreak: { fontSize: 14, color: colors.mutedForeground },
    emptyStreak: {
      alignItems: "center",
      paddingTop: 40,
      paddingHorizontal: 40,
      paddingBottom: 20,
    },
    emptyStreakTitle: { fontSize: 16, fontWeight: "700", color: colors.mutedForeground, marginTop: 12, textAlign: "center" },
    emptyStreakBody: { fontSize: 13, color: colors.mutedForeground, textAlign: "center", marginTop: 6 },
  });

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + webBottomPad + 80 }}
      >
        <View style={styles.header}>
          <Text style={styles.title}>{t.progress_screen}</Text>
          <Text style={styles.subtitle}>{t.track_discipline}</Text>
        </View>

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
            {/* LEFT: fire emoji + big number */}
            <View style={styles.streakLeft}>
              <Text style={styles.streakEmoji}>🔥</Text>
              <Text style={styles.streakNum}>{streak}</Text>
              <Text style={styles.streakLabel}>Day{"\n"}Streak</Text>
            </View>

            {/* RIGHT: title + level + XP bar */}
            <View style={styles.streakRight}>
              <Text style={styles.streakTitle}>
                {streak >= 21 ? "Unstoppable! 💪" : streak >= 7 ? "On fire! ⚡" : "You're doing great! 🎯"}
              </Text>
              <Text style={styles.streakSub}>
                {streak >= 21 ? "Discipline Mode activated" : streak >= 7 ? "Keep the momentum going" : "Keep your streak alive 🔥"}
              </Text>

              <View style={[styles.levelBadge, { borderColor: level.color + "40", backgroundColor: level.color + "12" }]}>
                <Feather name={level.icon as keyof typeof Feather.glyphMap} size={12} color={level.color} />
                <Text style={[styles.levelText, { color: level.color }]}>
                  {level.name}
                </Text>
              </View>

              {nextLevel && (() => {
                const progress = (streak - level.minStreak) / (nextLevel.minStreak - level.minStreak);
                const xpCurrent = Math.round(progress * 500);
                return (
                  <>
                    <View style={styles.xpBarBg}>
                      <View style={[styles.xpBarFill, { width: `${Math.round(progress * 100)}%` }]} />
                    </View>
                    <Text style={styles.xpLabel}>{xpCurrent} / 500 XP</Text>
                  </>
                );
              })()}

              {daysToNextReward !== null && daysToNextReward > 0 && (
                <View style={styles.rewardHint}>
                  <Feather name="gift" size={12} color={colors.warning} />
                  <Text style={styles.rewardHintText}>
                    Reward in {daysToNextReward}d
                  </Text>
                </View>
              )}
            </View>
          </View>
        )}

        <View style={styles.statsGrid}>
          {[
            { icon: "check-circle", value: `${completedToday}`, label: t.done_today, color: colors.primary },
            { icon: "unlock", value: `${unlockedThisWeek}`, label: t.unlocked_this_week, color: colors.success },
            { icon: "list", value: `${totalTasksEver}`, label: t.total_tasks_done, color: colors.accent },
            { icon: "monitor", value: screenTimeStr, label: t.screen_time_week, color: colors.warning },
          ].map((s) => (
            <View key={s.label} style={styles.statCard}>
              <Feather name={s.icon as keyof typeof Feather.glyphMap} size={20} color={s.color} />
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionLabel}>{t.history_30}</Text>
        <View style={styles.monthCard}>
          <MonthGrid history={history} />
          <View style={styles.monthLegend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.success + "40" }]} />
              <Text style={styles.legendText}>Unlocked</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.destructive + "40" }]} />
              <Text style={styles.legendText}>Missed</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.muted }]} />
              <Text style={styles.legendText}>No data</Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionLabel}>{t.friends}</Text>
        {friends.length > 0
          ? leaderboard.map((entry, i) => (
              <View key={entry.id} style={[styles.leaderRow, entry.isMe && { borderColor: colors.primary + "40", backgroundColor: colors.primary + "08" }]}>
                <Text style={[styles.rankNum, i === 0 && { color: colors.warning }]}>
                  {i + 1}
                </Text>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{entry.avatar}</Text>
                </View>
                <Text style={[styles.leaderName, entry.isMe && { color: colors.primary }]}>
                  {entry.name}{entry.isMe ? " (You)" : ""}
                </Text>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                  <Feather name="zap" size={14} color={colors.warning} />
                  <Text style={styles.leaderStreak}>{entry.streak}</Text>
                </View>
              </View>
            ))
          : (
            <View style={styles.emptyFriends}>
              <Text style={styles.emptyFriendsText}>
                Add friends to compare streaks and stay motivated together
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
              <Text style={styles.sheetTitle}>Add Friend</Text>
              <TextInput
                style={styles.input}
                placeholder="Friend's name"
                placeholderTextColor={colors.mutedForeground}
                value={friendName}
                onChangeText={setFriendName}
                autoFocus
              />
              <TextInput
                style={styles.input}
                placeholder="Their current streak (days)"
                placeholderTextColor={colors.mutedForeground}
                value={friendStreak}
                onChangeText={setFriendStreak}
                keyboardType="number-pad"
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
