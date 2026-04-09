import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useRef, useState } from "react";
import {
  Keyboard,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAppContext } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";
import {
  classifyTask,
  CATEGORY_ICON,
  CATEGORY_LABEL,
  CATEGORY_POINTS,
  CATEGORY_EMOJI,
  type TaskCategory,
} from "@/utils/taskIcons";

const REQUIRED = 3;

const CATEGORY_COLOR: Record<TaskCategory, string> = {
  Selftime: "#7c3aed",
  Cleaning: "#0284c7",
  Work:     "#475569",
  Goals:    "#4f46e5",
  Health:   "#dc2626",
};

const CATEGORY_BG: Record<TaskCategory, string> = {
  Selftime: "#f3e8ff",
  Cleaning: "#e0f2fe",
  Work:     "#f1f5f9",
  Goals:    "#eef2ff",
  Health:   "#fee2e2",
};

type Props = {
  visible: boolean;
  onClose: () => void;
};

export function PlanTomorrowSheet({ visible, onClose }: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { tomorrowTasks, addTomorrowTask, removeTomorrowTask } = useAppContext();
  const [title, setTitle] = useState("");
  const inputRef = useRef<TextInput>(null);

  const detected: TaskCategory = title.trim() ? classifyTask(title) : "Goals";
  const catColor = CATEGORY_COLOR[detected];
  const catBg = CATEGORY_BG[detected];

  const handleAdd = () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    addTomorrowTask(trimmed);
    setTitle("");
  };

  const handleConfirm = () => {
    if (tomorrowTasks.length < REQUIRED) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    onClose();
  };

  const planned = tomorrowTasks.length;
  const isReady = planned >= REQUIRED;

  const styles = StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.5)",
      justifyContent: "flex-end",
    },
    sheet: {
      backgroundColor: colors.card,
      borderTopLeftRadius: 32,
      borderTopRightRadius: 32,
      paddingTop: 12,
      paddingHorizontal: 20,
      paddingBottom: insets.bottom + 24,
      maxHeight: "88%",
    },
    handle: {
      width: 40,
      height: 4,
      borderRadius: 2,
      backgroundColor: colors.border,
      alignSelf: "center",
      marginBottom: 20,
    },
    headerRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      marginBottom: 20,
      gap: 12,
    },
    calendarCircle: {
      width: 52,
      height: 52,
      borderRadius: 16,
      backgroundColor: colors.primary + "18",
      alignItems: "center",
      justifyContent: "center",
    },
    headerText: {
      flex: 1,
    },
    headerTitle: {
      fontSize: 20,
      fontWeight: "900",
      color: colors.foreground,
    },
    headerSub: {
      fontSize: 13,
      color: colors.mutedForeground,
      marginTop: 2,
    },
    closeBtn: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: colors.muted,
      alignItems: "center",
      justifyContent: "center",
    },
    progressBar: {
      height: 6,
      backgroundColor: colors.border,
      borderRadius: 4,
      marginBottom: 6,
      overflow: "hidden",
    },
    progressFill: {
      height: 6,
      borderRadius: 4,
      backgroundColor: isReady ? colors.success : colors.primary,
      width: `${Math.min(100, (planned / REQUIRED) * 100)}%`,
    },
    progressLabel: {
      fontSize: 12,
      fontWeight: "700",
      color: isReady ? colors.success : colors.mutedForeground,
      textAlign: "right",
      marginBottom: 16,
    },
    inputRow: {
      flexDirection: "row",
      gap: 8,
      marginBottom: 16,
    },
    input: {
      flex: 1,
      borderWidth: 1.5,
      borderColor: colors.border,
      borderRadius: 14,
      padding: 12,
      fontSize: 15,
      color: colors.foreground,
      backgroundColor: colors.background,
    },
    addBtn: {
      width: 46,
      height: 46,
      borderRadius: 14,
      backgroundColor: catColor,
      alignItems: "center",
      justifyContent: "center",
    },
    addBtnDisabled: {
      backgroundColor: colors.muted,
    },
    taskList: {
      marginBottom: 16,
      maxHeight: 240,
    },
    taskItem: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.background,
      borderRadius: 14,
      padding: 12,
      marginBottom: 8,
      borderWidth: 1,
      borderColor: colors.border,
      gap: 10,
    },
    taskIconCircle: {
      width: 34,
      height: 34,
      borderRadius: 10,
      alignItems: "center",
      justifyContent: "center",
    },
    taskTitle: {
      flex: 1,
      fontSize: 14,
      fontWeight: "600",
      color: colors.foreground,
    },
    taskPts: {
      fontSize: 11,
      fontWeight: "800",
      color: colors.mutedForeground,
      marginRight: 4,
    },
    deleteBtn: {
      width: 28,
      height: 28,
      borderRadius: 8,
      backgroundColor: colors.muted,
      alignItems: "center",
      justifyContent: "center",
    },
    emptyHint: {
      alignItems: "center",
      paddingVertical: 24,
      gap: 6,
    },
    emptyText: {
      fontSize: 13,
      color: colors.mutedForeground,
      textAlign: "center",
    },
    confirmBtn: {
      backgroundColor: isReady ? colors.primary : colors.muted,
      borderRadius: 16,
      padding: 16,
      alignItems: "center",
    },
    confirmBtnText: {
      color: isReady ? colors.primaryForeground : colors.mutedForeground,
      fontWeight: "800",
      fontSize: 16,
    },
    successBadge: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      backgroundColor: colors.success + "18",
      borderRadius: 12,
      padding: 10,
      marginBottom: 14,
      borderWidth: 1,
      borderColor: colors.success + "30",
    },
    successText: {
      fontSize: 13,
      fontWeight: "700",
      color: colors.success,
      flex: 1,
    },
  });

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Pressable style={{ flex: 1 }} onPress={() => { Keyboard.dismiss(); onClose(); }} />
        <Pressable onPress={Keyboard.dismiss}>
          <View style={styles.sheet}>
            <View style={styles.handle} />

            <View style={styles.headerRow}>
              <View style={styles.calendarCircle}>
                <Feather name="calendar" size={24} color={colors.primary} />
              </View>
              <View style={styles.headerText}>
                <Text style={styles.headerTitle}>Plan Tomorrow</Text>
                <Text style={styles.headerSub}>Add at least 3 tasks for tomorrow</Text>
              </View>
              <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
                <Feather name="x" size={16} color={colors.foreground} />
              </TouchableOpacity>
            </View>

            {/* Progress */}
            <View style={styles.progressBar}>
              <View style={styles.progressFill} />
            </View>
            <Text style={styles.progressLabel}>
              {planned}/{REQUIRED} tasks planned {isReady ? "✓" : ""}
            </Text>

            {/* Success badge */}
            {isReady && (
              <View style={styles.successBadge}>
                <Feather name="check-circle" size={16} color={colors.success} />
                <Text style={styles.successText}>
                  Tomorrow is planned! Apps will unlock after today's tasks.
                </Text>
              </View>
            )}

            {/* Task list */}
            <ScrollView style={styles.taskList} showsVerticalScrollIndicator={false}>
              {tomorrowTasks.length === 0 ? (
                <View style={styles.emptyHint}>
                  <Text style={{ fontSize: 32 }}>📋</Text>
                  <Text style={styles.emptyText}>No tasks yet.{"\n"}Add at least 3 for tomorrow.</Text>
                </View>
              ) : (
                tomorrowTasks.map((task) => {
                  const cat: TaskCategory = task.category ?? classifyTask(task.title);
                  const bg = CATEGORY_BG[cat];
                  const col = CATEGORY_COLOR[cat];
                  const icon = CATEGORY_ICON[cat];
                  return (
                    <View key={task.id} style={styles.taskItem}>
                      <View style={[styles.taskIconCircle, { backgroundColor: bg }]}>
                        <Feather name={icon as any} size={16} color={col} />
                      </View>
                      <Text style={styles.taskTitle} numberOfLines={1}>{task.title}</Text>
                      <Text style={styles.taskPts}>{task.points}pt</Text>
                      <TouchableOpacity
                        style={styles.deleteBtn}
                        onPress={() => {
                          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                          removeTomorrowTask(task.id);
                        }}
                      >
                        <Feather name="x" size={12} color={colors.mutedForeground} />
                      </TouchableOpacity>
                    </View>
                  );
                })
              )}
            </ScrollView>

            {/* Input row */}
            <View style={styles.inputRow}>
              <TextInput
                ref={inputRef}
                style={styles.input}
                placeholder="e.g. Go for a run"
                placeholderTextColor={colors.mutedForeground}
                value={title}
                onChangeText={setTitle}
                returnKeyType="done"
                onSubmitEditing={handleAdd}
              />
              <TouchableOpacity
                style={[styles.addBtn, !title.trim() && styles.addBtnDisabled]}
                onPress={handleAdd}
                disabled={!title.trim()}
              >
                <Feather name="plus" size={20} color="white" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.confirmBtn}
              onPress={handleConfirm}
              disabled={!isReady}
            >
              <Text style={styles.confirmBtnText}>
                {isReady ? "Confirm Plan ✓" : `Add ${REQUIRED - planned} more task${REQUIRED - planned !== 1 ? "s" : ""} to confirm`}
              </Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </View>
    </Modal>
  );
}
