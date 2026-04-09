import { Feather } from "@expo/vector-icons";
import React from "react";
import {
  FlatList,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAppContext } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

function StatCard({
  icon,
  value,
  label,
  color,
}: {
  icon: keyof typeof Feather.glyphMap;
  value: string;
  label: string;
  color: string;
}) {
  const colors = useColors();
  const styles = StyleSheet.create({
    card: {
      flex: 1,
      backgroundColor: colors.card,
      borderRadius: colors.radius,
      padding: 16,
      alignItems: "center",
      borderWidth: 1,
      borderColor: colors.border,
    },
    iconContainer: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: color + "20",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 10,
    },
    value: {
      fontSize: 26,
      fontWeight: "800",
      color: colors.foreground,
    },
    label: {
      fontSize: 12,
      color: colors.mutedForeground,
      textAlign: "center",
      marginTop: 2,
      fontWeight: "500",
    },
  });
  return (
    <View style={styles.card}>
      <View style={styles.iconContainer}>
        <Feather name={icon} size={20} color={color} />
      </View>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

function DayRow({ date, tasksCompleted, totalTasks, unlocked }: {
  date: string;
  tasksCompleted: number;
  totalTasks: number;
  unlocked: boolean;
}) {
  const colors = useColors();
  const formattedDate = new Date(date + "T00:00:00").toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  const styles = StyleSheet.create({
    row: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 12,
      paddingHorizontal: 20,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    dot: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: unlocked ? colors.success : colors.destructive,
      marginRight: 12,
    },
    date: {
      fontSize: 14,
      color: colors.foreground,
      fontWeight: "500",
      flex: 1,
    },
    count: {
      fontSize: 13,
      color: colors.mutedForeground,
      marginRight: 8,
    },
    badge: {
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 12,
      backgroundColor: unlocked ? colors.success + "20" : colors.destructive + "10",
    },
    badgeText: {
      fontSize: 11,
      fontWeight: "700",
      color: unlocked ? colors.success : colors.destructive,
    },
  });

  return (
    <View style={styles.row}>
      <View style={styles.dot} />
      <Text style={styles.date}>{formattedDate}</Text>
      <Text style={styles.count}>{tasksCompleted}/{totalTasks}</Text>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>
          {unlocked ? "Unlocked" : "Locked"}
        </Text>
      </View>
    </View>
  );
}

export default function StatsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { streak, history, tasks } = useAppContext();

  const webTopPad = Platform.OS === "web" ? 67 : 0;
  const webBottomPad = Platform.OS === "web" ? 34 : 0;

  const totalDays = history.length;
  const unlockedDays = history.filter((d) => d.unlocked).length;
  const successRate =
    totalDays === 0 ? 0 : Math.round((unlockedDays / totalDays) * 100);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      paddingTop: insets.top + webTopPad + 8,
      paddingHorizontal: 20,
      paddingBottom: 16,
    },
    title: {
      fontSize: 28,
      fontWeight: "800",
      color: colors.foreground,
    },
    subtitle: {
      fontSize: 13,
      color: colors.mutedForeground,
      marginTop: 4,
    },
    statsGrid: {
      flexDirection: "row",
      paddingHorizontal: 16,
      gap: 12,
      marginBottom: 24,
    },
    sectionLabel: {
      paddingHorizontal: 20,
      paddingBottom: 4,
      fontSize: 13,
      fontWeight: "600",
      color: colors.mutedForeground,
      textTransform: "uppercase",
      letterSpacing: 0.5,
    },
    emptyHistory: {
      alignItems: "center",
      paddingTop: 40,
      paddingHorizontal: 40,
    },
    emptyText: {
      fontSize: 14,
      color: colors.mutedForeground,
      textAlign: "center",
      marginTop: 10,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Progress</Text>
        <Text style={styles.subtitle}>Track your daily discipline</Text>
      </View>

      <View style={styles.statsGrid}>
        <StatCard
          icon="zap"
          value={`${streak}`}
          label="Day Streak"
          color={colors.warning}
        />
        <StatCard
          icon="check-circle"
          value={`${successRate}%`}
          label="Success Rate"
          color={colors.success}
        />
        <StatCard
          icon="calendar"
          value={`${totalDays}`}
          label="Days Tracked"
          color={colors.primary}
        />
      </View>

      <Text style={styles.sectionLabel}>History (Last 30 Days)</Text>

      <FlatList
        data={history}
        keyExtractor={(item) => item.date}
        renderItem={({ item }) => <DayRow {...item} />}
        contentContainerStyle={{
          paddingBottom: insets.bottom + webBottomPad + 80,
        }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyHistory}>
            <Feather name="bar-chart-2" size={44} color={colors.border} />
            <Text style={styles.emptyText}>
              No history yet. Complete a full day to see your progress here.
            </Text>
          </View>
        }
      />
    </View>
  );
}
