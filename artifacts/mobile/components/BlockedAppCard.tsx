import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { type BlockedApp, useAppContext } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

type Props = {
  app: BlockedApp;
  isLocked: boolean;
};

export function BlockedAppCard({ app, isLocked }: Props) {
  const colors = useColors();
  const { removeBlockedApp } = useAppContext();

  const styles = StyleSheet.create({
    card: {
      backgroundColor: colors.card,
      borderRadius: colors.radius,
      marginHorizontal: 16,
      marginVertical: 5,
      padding: 14,
      flexDirection: "row",
      alignItems: "center",
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.04,
      shadowRadius: 3,
      elevation: 1,
    },
    iconContainer: {
      width: 44,
      height: 44,
      borderRadius: 12,
      backgroundColor: app.color + "20",
      alignItems: "center",
      justifyContent: "center",
      marginRight: 14,
    },
    content: {
      flex: 1,
    },
    name: {
      fontSize: 15,
      fontWeight: "600",
      color: colors.foreground,
    },
    statusRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 5,
      marginTop: 3,
    },
    statusText: {
      fontSize: 12,
      color: isLocked ? colors.destructive : colors.success,
      fontWeight: "500",
    },
    removeBtn: {
      padding: 8,
    },
  });

  return (
    <View style={styles.card}>
      <View style={styles.iconContainer}>
        <Feather
          name={app.icon as keyof typeof Feather.glyphMap}
          size={22}
          color={app.color}
        />
      </View>
      <View style={styles.content}>
        <Text style={styles.name}>{app.name}</Text>
        <View style={styles.statusRow}>
          <Feather
            name={isLocked ? "lock" : "unlock"}
            size={11}
            color={isLocked ? colors.destructive : colors.success}
          />
          <Text style={styles.statusText}>
            {isLocked ? "Locked until tasks done" : "Unlocked"}
          </Text>
        </View>
      </View>
      <TouchableOpacity
        style={styles.removeBtn}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          removeBlockedApp(app.id);
        }}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Feather name="minus-circle" size={20} color={colors.destructive} />
      </TouchableOpacity>
    </View>
  );
}
