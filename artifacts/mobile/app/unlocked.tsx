import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAppContext } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

export default function UnlockedScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { blockedApps, tasks, streak } = useAppContext();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.7)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;

  const webTopPad = Platform.OS === "web" ? 67 : 0;
  const webBottomPad = Platform.OS === "web" ? 34 : 0;

  useEffect(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, friction: 6, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start();
  }, []);

  const completedCount = tasks.filter((t) => t.completed).length;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      paddingTop: insets.top + webTopPad + 12,
      paddingHorizontal: 16,
      paddingBottom: 8,
      flexDirection: "row",
      alignItems: "center",
    },
    backBtn: {
      width: 38,
      height: 38,
      borderRadius: 19,
      backgroundColor: colors.muted,
      alignItems: "center",
      justifyContent: "center",
    },
    heroSection: {
      alignItems: "center",
      paddingTop: 32,
      paddingBottom: 36,
      paddingHorizontal: 24,
    },
    iconRing: {
      width: 100,
      height: 100,
      borderRadius: 50,
      backgroundColor: colors.success + "20",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 20,
      borderWidth: 2,
      borderColor: colors.success + "40",
    },
    heroTitle: {
      fontSize: 30,
      fontWeight: "900",
      color: colors.foreground,
      textAlign: "center",
      marginBottom: 8,
    },
    heroSub: {
      fontSize: 15,
      color: colors.mutedForeground,
      textAlign: "center",
      lineHeight: 22,
    },
    statsRow: {
      flexDirection: "row",
      marginHorizontal: 16,
      gap: 10,
      marginBottom: 28,
    },
    statCard: {
      flex: 1,
      backgroundColor: colors.card,
      borderRadius: colors.radius,
      padding: 16,
      alignItems: "center",
      borderWidth: 1,
      borderColor: colors.border,
    },
    statValue: {
      fontSize: 24,
      fontWeight: "800",
      color: colors.foreground,
      marginTop: 4,
    },
    statLabel: {
      fontSize: 12,
      color: colors.mutedForeground,
      textAlign: "center",
      marginTop: 2,
    },
    sectionLabel: {
      paddingHorizontal: 20,
      paddingBottom: 10,
      fontSize: 13,
      fontWeight: "600",
      color: colors.mutedForeground,
      textTransform: "uppercase",
      letterSpacing: 0.5,
    },
    appItem: {
      flexDirection: "row",
      alignItems: "center",
      marginHorizontal: 16,
      backgroundColor: colors.card,
      borderRadius: colors.radius,
      padding: 14,
      marginBottom: 8,
      borderWidth: 1,
      borderColor: colors.success + "30",
      gap: 14,
    },
    appIconBg: {
      width: 44,
      height: 44,
      borderRadius: 12,
      alignItems: "center",
      justifyContent: "center",
    },
    appName: {
      flex: 1,
      fontSize: 15,
      fontWeight: "600",
      color: colors.foreground,
    },
    unlockedBadge: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      backgroundColor: colors.success + "15",
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
    },
    unlockedText: {
      fontSize: 12,
      fontWeight: "600",
      color: colors.success,
    },
    doneBtn: {
      marginHorizontal: 16,
      marginTop: 16,
      backgroundColor: colors.primary,
      borderRadius: colors.radius,
      padding: 16,
      alignItems: "center",
      marginBottom: insets.bottom + webBottomPad + 16,
    },
    doneBtnText: {
      fontSize: 16,
      fontWeight: "700",
      color: colors.primaryForeground,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Feather name="arrow-left" size={18} color={colors.foreground} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={blockedApps}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListHeaderComponent={
          <>
            <Animated.View
              style={[
                styles.heroSection,
                { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
              ]}
            >
              <View style={styles.iconRing}>
                <Feather name="unlock" size={44} color={colors.success} />
              </View>
              <Text style={styles.heroTitle}>You did it!</Text>
              <Text style={styles.heroSub}>
                All tasks completed. Your blocked apps are now unlocked for today.
              </Text>
            </Animated.View>

            <Animated.View
              style={[
                styles.statsRow,
                { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
              ]}
            >
              <View style={styles.statCard}>
                <Feather name="check-circle" size={22} color={colors.success} />
                <Text style={styles.statValue}>{completedCount}</Text>
                <Text style={styles.statLabel}>Tasks Done</Text>
              </View>
              <View style={styles.statCard}>
                <Feather name="zap" size={22} color={colors.warning} />
                <Text style={styles.statValue}>{streak}</Text>
                <Text style={styles.statLabel}>Day Streak</Text>
              </View>
              <View style={styles.statCard}>
                <Feather name="shield" size={22} color={colors.primary} />
                <Text style={styles.statValue}>{blockedApps.length}</Text>
                <Text style={styles.statLabel}>Apps Free</Text>
              </View>
            </Animated.View>

            <Text style={styles.sectionLabel}>Unlocked Apps</Text>
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.appItem}>
            <View style={[styles.appIconBg, { backgroundColor: item.color + "20" }]}>
              <Feather
                name={item.icon as keyof typeof Feather.glyphMap}
                size={22}
                color={item.color}
              />
            </View>
            <Text style={styles.appName}>{item.name}</Text>
            <View style={styles.unlockedBadge}>
              <Feather name="unlock" size={11} color={colors.success} />
              <Text style={styles.unlockedText}>Unlocked</Text>
            </View>
          </View>
        )}
        ListFooterComponent={
          <TouchableOpacity
            style={styles.doneBtn}
            onPress={() => router.back()}
          >
            <Text style={styles.doneBtnText}>Back to Tasks</Text>
          </TouchableOpacity>
        }
      />
    </View>
  );
}
