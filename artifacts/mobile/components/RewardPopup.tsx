import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { type ScheduledReward } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

type Props = {
  reward: ScheduledReward | null;
  onClaim: (day: number) => void;
};

const BOOST_ICONS: Record<string, string> = {
  task_skip: "skip-forward",
  streak_shield: "shield",
  extra_time: "clock",
  second_chance: "rotate-ccw",
};

const BOOST_COLORS: Record<string, string> = {
  task_skip: "#8b5cf6",
  streak_shield: "#0284c7",
  extra_time: "#16a34a",
  second_chance: "#ea580c",
};

const TIER_LABELS: Record<string, string> = {
  short: "Daily Reward",
  medium: "Weekly Reward",
  long: "Monthly Reward",
  rare: "Rare Reward",
};

const TIER_COLORS: Record<string, string> = {
  short: "#22c55e",
  medium: "#3b82f6",
  long: "#8b5cf6",
  rare: "#f59e0b",
};

export function RewardPopup({ reward, onClaim }: Props) {
  const colors = useColors();
  const scaleAnim = useRef(new Animated.Value(0.6)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (reward) {
      setRevealed(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Animated.parallel([
        Animated.spring(scaleAnim, { toValue: 1, friction: 5, tension: 80, useNativeDriver: true }),
        Animated.timing(fadeAnim, { toValue: 1, duration: 250, useNativeDriver: true }),
      ]).start(() => {
        Animated.loop(
          Animated.sequence([
            Animated.timing(glowAnim, { toValue: 1, duration: 1200, useNativeDriver: true }),
            Animated.timing(glowAnim, { toValue: 0, duration: 1200, useNativeDriver: true }),
          ]),
        ).start();
      });
    } else {
      scaleAnim.setValue(0.6);
      fadeAnim.setValue(0);
      glowAnim.setValue(0);
    }
  }, [reward]);

  const handleReveal = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    setRevealed(true);
  };

  const handleClaim = () => {
    if (reward) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      onClaim(reward.day);
    }
  };

  const tierColor = reward ? TIER_COLORS[reward.tier] : "#f59e0b";

  let rewardIcon = "gift";
  let rewardColor = tierColor;
  if (reward?.kind.type === "boost") {
    rewardIcon = BOOST_ICONS[reward.kind.boost] ?? "zap";
    rewardColor = BOOST_COLORS[reward.kind.boost] ?? tierColor;
  } else if (reward?.kind.type === "theme") {
    rewardIcon = "sun";
  } else if (reward?.kind.type === "title") {
    rewardIcon = "award";
  }

  const styles = StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.7)",
      alignItems: "center",
      justifyContent: "center",
      padding: 28,
    },
    card: {
      backgroundColor: colors.card,
      borderRadius: 28,
      padding: 28,
      alignItems: "center",
      width: "100%",
      shadowColor: tierColor,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.35,
      shadowRadius: 28,
      elevation: 12,
    },
    tierBadge: {
      paddingHorizontal: 14,
      paddingVertical: 5,
      borderRadius: 20,
      marginBottom: 20,
    },
    tierText: {
      fontSize: 11,
      fontWeight: "800",
      textTransform: "uppercase",
      letterSpacing: 1.2,
    },
    iconOuter: {
      width: 100,
      height: 100,
      borderRadius: 50,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 20,
    },
    iconInner: {
      width: 72,
      height: 72,
      borderRadius: 36,
      alignItems: "center",
      justifyContent: "center",
    },
    mysteryBox: {
      fontSize: 52,
      marginBottom: 20,
    },
    preTitle: {
      fontSize: 13,
      color: colors.mutedForeground,
      fontWeight: "600",
      textTransform: "uppercase",
      letterSpacing: 0.8,
      marginBottom: 6,
    },
    rewardTitle: {
      fontSize: 26,
      fontWeight: "900",
      color: colors.foreground,
      textAlign: "center",
      marginBottom: 8,
    },
    rewardDesc: {
      fontSize: 14,
      color: colors.mutedForeground,
      textAlign: "center",
      lineHeight: 21,
      marginBottom: 28,
    },
    revealBtn: {
      width: "100%",
      borderRadius: colors.radius,
      padding: 16,
      alignItems: "center",
      marginBottom: 10,
    },
    revealBtnText: {
      fontSize: 16,
      fontWeight: "800",
      color: "#ffffff",
    },
    claimBtn: {
      width: "100%",
      backgroundColor: colors.primary,
      borderRadius: colors.radius,
      padding: 16,
      alignItems: "center",
    },
    claimBtnText: {
      fontSize: 16,
      fontWeight: "800",
      color: colors.primaryForeground,
    },
  });

  const glowOpacity = glowAnim.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1] });

  return (
    <Modal visible={!!reward} transparent animationType="none" onRequestClose={handleClaim}>
      <Animated.View style={[styles.overlay, { opacity: fadeAnim }]}>
        <Animated.View style={[{ transform: [{ scale: scaleAnim }], width: "100%" }]}>
          <View style={styles.card}>
            <View style={[styles.tierBadge, { backgroundColor: tierColor + "20" }]}>
              <Text style={[styles.tierText, { color: tierColor }]}>
                {reward ? TIER_LABELS[reward.tier] : ""}
              </Text>
            </View>

            {!revealed ? (
              <>
                <Animated.Text style={[styles.mysteryBox, { opacity: glowOpacity }]}>
                  🎁
                </Animated.Text>
                <Text style={styles.preTitle}>Reward Unlocked!</Text>
                <Text style={styles.rewardTitle}>Surprise Waiting...</Text>
                <Text style={styles.rewardDesc}>
                  You've earned a reward at day {reward?.day}. Tap to reveal what's inside!
                </Text>
                <TouchableOpacity
                  style={[styles.revealBtn, { backgroundColor: tierColor }]}
                  onPress={handleReveal}
                >
                  <Text style={styles.revealBtnText}>✨ Reveal Reward</Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <Animated.View style={[styles.iconOuter, { backgroundColor: rewardColor + "20", opacity: glowOpacity }]}>
                  <View style={[styles.iconInner, { backgroundColor: rewardColor + "30" }]}>
                    <Feather name={rewardIcon as any} size={34} color={rewardColor} />
                  </View>
                </Animated.View>
                <Text style={styles.preTitle}>You Got</Text>
                <Text style={styles.rewardTitle}>{reward?.label}</Text>
                <Text style={styles.rewardDesc}>{reward?.description}</Text>
                <TouchableOpacity style={styles.claimBtn} onPress={handleClaim}>
                  <Text style={styles.claimBtnText}>Claim Reward</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}
