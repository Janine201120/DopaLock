import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

type Props = {
  onPlanNow: () => void;
  tasksCount: number;
};

export function EveningGate({ onPlanNow, tasksCount }: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  const handlePlanNow = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onPlanNow();
  };

  const styles = StyleSheet.create({
    container: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: colors.background,
      zIndex: 999,
      paddingTop: insets.top,
      paddingBottom: insets.bottom,
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: 32,
    },
    lockCircle: {
      width: 100,
      height: 100,
      borderRadius: 50,
      backgroundColor: colors.destructive + "15",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 28,
      borderWidth: 2,
      borderColor: colors.destructive + "30",
    },
    title: {
      fontSize: 24,
      fontWeight: "900",
      color: colors.foreground,
      textAlign: "center",
      marginBottom: 14,
      lineHeight: 30,
    },
    body: {
      fontSize: 15,
      color: colors.mutedForeground,
      textAlign: "center",
      lineHeight: 22,
      marginBottom: 36,
    },
    infoBox: {
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 16,
      width: "100%",
      marginBottom: 32,
      borderWidth: 1,
      borderColor: colors.border,
    },
    infoRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      marginBottom: 10,
    },
    infoRowLast: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
    },
    infoText: {
      fontSize: 13,
      color: colors.mutedForeground,
      flex: 1,
      lineHeight: 18,
    },
    infoTextBold: {
      fontWeight: "700",
      color: colors.foreground,
    },
    planBtn: {
      backgroundColor: colors.primary,
      borderRadius: 18,
      paddingVertical: 18,
      paddingHorizontal: 40,
      alignItems: "center",
      width: "100%",
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.35,
      shadowRadius: 12,
      elevation: 6,
    },
    planBtnText: {
      color: colors.primaryForeground,
      fontSize: 17,
      fontWeight: "900",
      letterSpacing: 0.3,
    },
    tasksHint: {
      marginTop: 16,
      fontSize: 13,
      color: colors.mutedForeground,
      textAlign: "center",
    },
    tasksCount: {
      color: tasksCount >= 3 ? colors.success : colors.destructive,
      fontWeight: "700",
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.lockCircle}>
        <Feather name="lock" size={44} color={colors.destructive} />
      </View>

      <Text style={styles.title}>Apps Locked</Text>

      <Text style={styles.body}>
        You need to plan at least 3 tasks for tomorrow to unlock your apps.
      </Text>

      <View style={styles.infoBox}>
        <View style={styles.infoRow}>
          <Feather name="moon" size={16} color={colors.primary} />
          <Text style={styles.infoText}>
            <Text style={styles.infoTextBold}>Evening planning</Text> must be done between{" "}
            <Text style={styles.infoTextBold}>18:00 – 05:59</Text>
          </Text>
        </View>
        <View style={styles.infoRow}>
          <Feather name="check-circle" size={16} color={colors.success} />
          <Text style={styles.infoText}>
            Add <Text style={styles.infoTextBold}>3 or more tasks</Text> to unlock tomorrow
          </Text>
        </View>
        <View style={styles.infoRowLast}>
          <Feather name="camera" size={16} color={colors.mutedForeground} />
          <Text style={styles.infoText}>
            Complete them with <Text style={styles.infoTextBold}>photo proof</Text> during the day
          </Text>
        </View>
      </View>

      <TouchableOpacity style={styles.planBtn} onPress={handlePlanNow} activeOpacity={0.85}>
        <Text style={styles.planBtnText}>Plan now →</Text>
      </TouchableOpacity>

      <Text style={styles.tasksHint}>
        Tasks planned:{" "}
        <Text style={styles.tasksCount}>{tasksCount}</Text>
        {" / 3 required"}
      </Text>
    </View>
  );
}
