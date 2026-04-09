import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { type Reward } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

type Props = {
  reward: Reward | null;
  onDismiss: () => void;
};

export function RewardPopup({ reward, onDismiss }: Props) {
  const colors = useColors();
  const scaleAnim = useRef(new Animated.Value(0.5)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (reward) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Animated.parallel([
        Animated.spring(scaleAnim, { toValue: 1, friction: 5, useNativeDriver: true }),
        Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
      ]).start();
    } else {
      scaleAnim.setValue(0.5);
      fadeAnim.setValue(0);
    }
  }, [reward]);

  const rewardIcon = reward?.type === "theme" ? "sun" : reward?.type === "bonus" ? "clock" : "award";

  const styles = StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.6)",
      alignItems: "center",
      justifyContent: "center",
      padding: 32,
    },
    card: {
      backgroundColor: colors.card,
      borderRadius: 24,
      padding: 32,
      alignItems: "center",
      width: "100%",
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.2,
      shadowRadius: 24,
      elevation: 10,
    },
    iconRing: {
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: colors.warning + "25",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 20,
      borderWidth: 3,
      borderColor: colors.warning + "50",
    },
    badge: {
      backgroundColor: colors.warning + "20",
      paddingHorizontal: 12,
      paddingVertical: 4,
      borderRadius: 20,
      marginBottom: 12,
    },
    badgeText: {
      fontSize: 12,
      fontWeight: "700",
      color: colors.warning,
      textTransform: "uppercase",
      letterSpacing: 1,
    },
    title: {
      fontSize: 24,
      fontWeight: "900",
      color: colors.foreground,
      textAlign: "center",
      marginBottom: 8,
    },
    description: {
      fontSize: 15,
      color: colors.mutedForeground,
      textAlign: "center",
      lineHeight: 22,
      marginBottom: 28,
    },
    btn: {
      backgroundColor: colors.primary,
      borderRadius: colors.radius,
      paddingHorizontal: 32,
      paddingVertical: 14,
      width: "100%",
      alignItems: "center",
    },
    btnText: {
      fontSize: 16,
      fontWeight: "700",
      color: colors.primaryForeground,
    },
  });

  return (
    <Modal visible={!!reward} transparent animationType="none" onRequestClose={onDismiss}>
      <Animated.View style={[styles.overlay, { opacity: fadeAnim }]}>
        <Animated.View style={[{ transform: [{ scale: scaleAnim }], width: "100%" }]}>
          <View style={styles.card}>
            <View style={styles.iconRing}>
              <Feather name={rewardIcon} size={36} color={colors.warning} />
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Reward Unlocked!</Text>
            </View>
            <Text style={styles.title}>{reward?.title}</Text>
            <Text style={styles.description}>{reward?.description}</Text>
            <TouchableOpacity style={styles.btn} onPress={onDismiss}>
              <Text style={styles.btnText}>Claim Reward</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}
