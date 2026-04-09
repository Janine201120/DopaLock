import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useEffect, useRef, useState } from "react";
import {
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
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
  CATEGORY_POINTS,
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

  const planned = tomorrowTasks.length;
  const isReady = planned >= REQUIRED;
  const detected: TaskCategory = title.trim() ? classifyTask(title) : "Goals";

  useEffect(() => {
    if (visible) {
      setTitle("");
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [visible]);

  const handleAdd = () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    addTomorrowTask(trimmed);
    setTitle("");
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const handleConfirm = () => {
    if (!isReady) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "flex-end" }}>
        {/* Tap-to-close backdrop */}
        <Pressable
          style={StyleSheet.absoluteFillObject}
          onPress={() => { Keyboard.dismiss(); onClose(); }}
        />

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={0}
        >
          {/* Sheet — plain View, NOT wrapped in another Pressable */}
          <View style={[styles.sheet, {
            backgroundColor: colors.card,
            paddingBottom: insets.bottom + 20,
          }]}>
            {/* Handle */}
            <View style={[styles.handle, { backgroundColor: colors.border }]} />

            {/* Header */}
            <View style={styles.headerRow}>
              <View style={[styles.calCircle, { backgroundColor: colors.primary + "18" }]}>
                <Feather name="calendar" size={22} color={colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.headerTitle, { color: colors.foreground }]}>
                  Plan Tomorrow
                </Text>
                <Text style={[styles.headerSub, { color: colors.mutedForeground }]}>
                  Add at least 3 tasks for the next day
                </Text>
              </View>
              <TouchableOpacity
                onPress={onClose}
                hitSlop={12}
                style={[styles.closeBtn, { backgroundColor: colors.muted }]}
              >
                <Feather name="x" size={16} color={colors.foreground} />
              </TouchableOpacity>
            </View>

            {/* ── Big counter badge ── */}
            <View style={[styles.counterRow, {
              backgroundColor: isReady ? colors.success + "15" : colors.primary + "12",
              borderColor: isReady ? colors.success + "40" : colors.primary + "30",
            }]}>
              <View style={[styles.counterBubble, {
                backgroundColor: isReady ? colors.success : colors.primary,
              }]}>
                <Text style={styles.counterNum}>{planned}</Text>
              </View>
              <Text style={[styles.counterSlash, { color: colors.mutedForeground }]}>/</Text>
              <View style={[styles.counterBubble, { backgroundColor: colors.border }]}>
                <Text style={[styles.counterNum, { color: colors.foreground }]}>{REQUIRED}</Text>
              </View>
              <Text style={[styles.counterLabel, {
                color: isReady ? colors.success : colors.foreground,
              }]}>
                {isReady
                  ? "Ready! ✓ You can confirm."
                  : `Add ${REQUIRED - planned} more task${REQUIRED - planned !== 1 ? "s" : ""}`}
              </Text>
            </View>

            {/* Progress bar */}
            <View style={[styles.progressBg, { backgroundColor: colors.border }]}>
              <View style={[styles.progressFill, {
                backgroundColor: isReady ? colors.success : colors.primary,
                width: `${Math.min(100, (planned / REQUIRED) * 100)}%` as any,
              }]} />
            </View>

            {/* Task list */}
            <FlatList
              data={tomorrowTasks}
              keyExtractor={(item) => item.id}
              style={{ maxHeight: 180, marginTop: 12 }}
              keyboardShouldPersistTaps="handled"
              ListEmptyComponent={
                <View style={styles.emptyArea}>
                  <Text style={{ fontSize: 28 }}>📋</Text>
                  <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
                    No tasks yet — type below to add
                  </Text>
                </View>
              }
              renderItem={({ item }) => {
                const cat: TaskCategory = item.category ?? classifyTask(item.title);
                return (
                  <View style={[styles.taskRow, { backgroundColor: colors.background, borderColor: colors.border }]}>
                    <View style={[styles.taskIcon, { backgroundColor: CATEGORY_BG[cat] }]}>
                      <Feather name={CATEGORY_ICON[cat] as any} size={14} color={CATEGORY_COLOR[cat]} />
                    </View>
                    <Text style={[styles.taskTitle, { color: colors.foreground }]} numberOfLines={1}>
                      {item.title}
                    </Text>
                    <Text style={[styles.taskPts, { color: colors.mutedForeground }]}>
                      {item.points}pt
                    </Text>
                    <TouchableOpacity
                      onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                        removeTomorrowTask(item.id);
                      }}
                      hitSlop={8}
                      style={[styles.delBtn, { backgroundColor: colors.muted }]}
                    >
                      <Feather name="x" size={11} color={colors.mutedForeground} />
                    </TouchableOpacity>
                  </View>
                );
              }}
            />

            {/* Input row */}
            <View style={[styles.inputRow, { marginTop: 12 }]}>
              <TextInput
                ref={inputRef}
                style={[styles.input, {
                  borderColor: title.trim() ? CATEGORY_COLOR[detected] : colors.border,
                  color: colors.foreground,
                  backgroundColor: colors.background,
                }]}
                placeholder="Type a task, e.g. Go for a run"
                placeholderTextColor={colors.mutedForeground}
                value={title}
                onChangeText={setTitle}
                returnKeyType="done"
                onSubmitEditing={handleAdd}
                blurOnSubmit={false}
              />
              <TouchableOpacity
                style={[styles.addBtn, {
                  backgroundColor: title.trim() ? CATEGORY_COLOR[detected] : colors.muted,
                }]}
                onPress={handleAdd}
                disabled={!title.trim()}
                activeOpacity={0.75}
              >
                <Feather name="plus" size={22} color="white" />
              </TouchableOpacity>
            </View>

            {/* Confirm button */}
            <TouchableOpacity
              style={[styles.confirmBtn, {
                backgroundColor: isReady ? colors.primary : colors.border,
                marginTop: 10,
              }]}
              onPress={handleConfirm}
              disabled={!isReady}
              activeOpacity={isReady ? 0.8 : 1}
            >
              <Text style={[styles.confirmText, {
                color: isReady ? colors.primaryForeground : colors.mutedForeground,
              }]}>
                {isReady
                  ? "Confirm Plan ✓"
                  : `Need ${REQUIRED - planned} more task${REQUIRED - planned !== 1 ? "s" : ""} to confirm`}
              </Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  sheet: {
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 10,
    paddingHorizontal: 20,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 18,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 18,
  },
  calCircle: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 19,
    fontWeight: "900",
  },
  headerSub: {
    fontSize: 12,
    marginTop: 1,
  },
  closeBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  counterRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderRadius: 16,
    borderWidth: 1.5,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  counterBubble: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  counterNum: {
    fontSize: 17,
    fontWeight: "900",
    color: "white",
  },
  counterSlash: {
    fontSize: 20,
    fontWeight: "300",
  },
  counterLabel: {
    flex: 1,
    fontSize: 13,
    fontWeight: "700",
  },
  progressBg: {
    height: 5,
    borderRadius: 3,
    marginTop: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: 5,
    borderRadius: 3,
  },
  emptyArea: {
    alignItems: "center",
    paddingVertical: 18,
    gap: 6,
  },
  emptyText: {
    fontSize: 13,
    textAlign: "center",
  },
  taskRow: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    padding: 10,
    marginBottom: 6,
    borderWidth: 1,
    gap: 8,
  },
  taskIcon: {
    width: 30,
    height: 30,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  taskTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: "600",
  },
  taskPts: {
    fontSize: 11,
    fontWeight: "700",
  },
  delBtn: {
    width: 24,
    height: 24,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  input: {
    flex: 1,
    borderWidth: 2,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
  },
  addBtn: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  confirmBtn: {
    borderRadius: 16,
    padding: 15,
    alignItems: "center",
  },
  confirmText: {
    fontSize: 15,
    fontWeight: "800",
  },
});
