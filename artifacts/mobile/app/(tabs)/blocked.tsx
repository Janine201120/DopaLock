import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  FlatList,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BlockedAppCard } from "@/components/BlockedAppCard";
import { useAppContext } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

const APP_PRESETS = [
  { name: "Instagram", icon: "instagram", color: "#E1306C" },
  { name: "TikTok", icon: "music", color: "#010101" },
  { name: "Twitter / X", icon: "twitter", color: "#1DA1F2" },
  { name: "YouTube", icon: "youtube", color: "#FF0000" },
  { name: "Reddit", icon: "globe", color: "#FF4500" },
  { name: "Snapchat", icon: "camera", color: "#FFFC00" },
  { name: "Facebook", icon: "facebook", color: "#1877F2" },
  { name: "LinkedIn", icon: "linkedin", color: "#0077B5" },
  { name: "Pinterest", icon: "image", color: "#E60023" },
  { name: "Discord", icon: "message-circle", color: "#5865F2" },
  { name: "Twitch", icon: "tv", color: "#9146FF" },
  { name: "Netflix", icon: "film", color: "#E50914" },
];

export default function BlockedAppsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { blockedApps, addBlockedApp, allTasksCompleted } = useAppContext();
  const [showPicker, setShowPicker] = useState(false);

  const webTopPad = Platform.OS === "web" ? 67 : 0;
  const webBottomPad = Platform.OS === "web" ? 34 : 0;

  const availablePresets = APP_PRESETS.filter(
    (p) => !blockedApps.find((a) => a.name === p.name),
  );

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
    statusCard: {
      marginHorizontal: 16,
      marginBottom: 16,
      borderRadius: colors.radius,
      padding: 16,
      backgroundColor: allTasksCompleted
        ? colors.success + "15"
        : colors.destructive + "10",
      borderWidth: 1,
      borderColor: allTasksCompleted
        ? colors.success + "30"
        : colors.destructive + "20",
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
    },
    statusIcon: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: allTasksCompleted
        ? colors.success + "25"
        : colors.destructive + "20",
      alignItems: "center",
      justifyContent: "center",
    },
    statusTitle: {
      fontSize: 15,
      fontWeight: "700",
      color: allTasksCompleted ? colors.success : colors.destructive,
    },
    statusSub: {
      fontSize: 12,
      color: colors.mutedForeground,
      marginTop: 2,
    },
    sectionLabel: {
      paddingHorizontal: 20,
      paddingBottom: 8,
      fontSize: 13,
      fontWeight: "600",
      color: colors.mutedForeground,
      textTransform: "uppercase",
      letterSpacing: 0.5,
    },
    addBtn: {
      marginHorizontal: 16,
      marginTop: 8,
      backgroundColor: colors.primary + "15",
      borderRadius: colors.radius,
      padding: 14,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      borderWidth: 1,
      borderColor: colors.primary + "30",
      borderStyle: "dashed",
    },
    addBtnText: {
      fontSize: 15,
      fontWeight: "600",
      color: colors.primary,
    },
    empty: {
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
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.4)",
      justifyContent: "flex-end",
    },
    pickerSheet: {
      backgroundColor: colors.card,
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      paddingTop: 12,
      paddingBottom: insets.bottom + 20,
      maxHeight: "75%",
    },
    pickerHandle: {
      width: 36,
      height: 4,
      borderRadius: 2,
      backgroundColor: colors.border,
      alignSelf: "center",
      marginBottom: 16,
    },
    pickerTitle: {
      fontSize: 18,
      fontWeight: "700",
      color: colors.foreground,
      paddingHorizontal: 20,
      marginBottom: 12,
    },
    presetItem: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 20,
      paddingVertical: 13,
      gap: 14,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    presetIcon: {
      width: 40,
      height: 40,
      borderRadius: 10,
      alignItems: "center",
      justifyContent: "center",
    },
    presetName: {
      fontSize: 15,
      fontWeight: "600",
      color: colors.foreground,
    },
    addPresetBtn: {
      marginLeft: "auto",
      padding: 6,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Blocked Apps</Text>
        <Text style={styles.subtitle}>
          These apps stay locked until all tasks are completed
        </Text>
      </View>

      <View style={styles.statusCard}>
        <View style={styles.statusIcon}>
          <Feather
            name={allTasksCompleted ? "unlock" : "lock"}
            size={20}
            color={allTasksCompleted ? colors.success : colors.destructive}
          />
        </View>
        <View>
          <Text style={styles.statusTitle}>
            {allTasksCompleted ? "Apps Unlocked" : "Apps Locked"}
          </Text>
          <Text style={styles.statusSub}>
            {allTasksCompleted
              ? "You completed all tasks today!"
              : "Complete all tasks to unlock"}
          </Text>
        </View>
      </View>

      <Text style={styles.sectionLabel}>
        {blockedApps.length} app{blockedApps.length !== 1 ? "s" : ""} blocked
      </Text>

      <FlatList
        data={blockedApps}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <BlockedAppCard app={item} isLocked={!allTasksCompleted} />
        )}
        contentContainerStyle={{
          paddingBottom: insets.bottom + webBottomPad + 80,
        }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Feather name="shield-off" size={44} color={colors.border} />
            <Text style={styles.emptyText}>
              No blocked apps yet. Add apps you want to limit access to.
            </Text>
          </View>
        }
        ListFooterComponent={
          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              setShowPicker(true);
            }}
          >
            <Feather name="plus" size={18} color={colors.primary} />
            <Text style={styles.addBtnText}>Add App to Block</Text>
          </TouchableOpacity>
        }
      />

      <Modal
        visible={showPicker}
        transparent
        animationType="slide"
        onRequestClose={() => setShowPicker(false)}
      >
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={() => setShowPicker(false)}
        >
          <TouchableOpacity activeOpacity={1}>
            <View style={styles.pickerSheet}>
              <View style={styles.pickerHandle} />
              <Text style={styles.pickerTitle}>Choose an App</Text>
              <ScrollView showsVerticalScrollIndicator={false}>
                {availablePresets.map((preset) => (
                  <TouchableOpacity
                    key={preset.name}
                    style={styles.presetItem}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      addBlockedApp(preset);
                      setShowPicker(false);
                    }}
                  >
                    <View style={[styles.presetIcon, { backgroundColor: preset.color + "20" }]}>
                      <Feather
                        name={preset.icon as keyof typeof Feather.glyphMap}
                        size={20}
                        color={preset.color}
                      />
                    </View>
                    <Text style={styles.presetName}>{preset.name}</Text>
                    <TouchableOpacity style={styles.addPresetBtn}>
                      <Feather name="plus-circle" size={22} color={colors.primary} />
                    </TouchableOpacity>
                  </TouchableOpacity>
                ))}
                {availablePresets.length === 0 && (
                  <View style={{ padding: 24, alignItems: "center" }}>
                    <Text style={{ color: colors.mutedForeground }}>
                      All preset apps are already added
                    </Text>
                  </View>
                )}
              </ScrollView>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}
