import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useEffect, useRef, useState } from "react";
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

import { type Difficulty, DIFFICULTY_POINTS, useAppContext } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";
import { ICON_OPTIONS, getTaskIcon, type TaskIconInfo } from "@/utils/taskIcons";

type Props = {
  visible: boolean;
  onClose: () => void;
};

type DifficultyOption = {
  value: Difficulty;
  label: string;
  pts: number;
  color: string;
  bg: string;
  emoji: string;
};

const DIFFICULTY_OPTIONS: DifficultyOption[] = [
  { value: "easy",   label: "Easy",   pts: 1, color: "#16a34a", bg: "#dcfce7", emoji: "🌱" },
  { value: "medium", label: "Medium", pts: 2, color: "#d97706", bg: "#fef3c7", emoji: "⚡" },
  { value: "hard",   label: "Hard",   pts: 3, color: "#dc2626", bg: "#fee2e2", emoji: "🔥" },
];

export function AddTaskSheet({ visible, onClose }: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { addTask } = useAppContext();
  const [title, setTitle] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
  const [selectedIcon, setSelectedIcon] = useState<TaskIconInfo>(ICON_OPTIONS[0]);
  const [iconLockedByUser, setIconLockedByUser] = useState(false);
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    if (!iconLockedByUser && title.trim()) {
      const detected = getTaskIcon(title);
      setSelectedIcon(detected);
    }
  }, [title, iconLockedByUser]);

  useEffect(() => {
    if (!visible) {
      setTitle("");
      setDifficulty("medium");
      setSelectedIcon(ICON_OPTIONS[0]);
      setIconLockedByUser(false);
    }
  }, [visible]);

  const handleAdd = () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    addTask(trimmed, difficulty, selectedIcon.icon);
    setTitle("");
    setDifficulty("medium");
    setSelectedIcon(ICON_OPTIONS[0]);
    setIconLockedByUser(false);
    onClose();
  };

  const styles = StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.45)",
      justifyContent: "flex-end",
    },
    sheet: {
      backgroundColor: colors.card,
      borderTopLeftRadius: 32,
      borderTopRightRadius: 32,
      paddingTop: 12,
      paddingHorizontal: 20,
      paddingBottom: insets.bottom + 24,
    },
    handle: {
      width: 40,
      height: 4,
      borderRadius: 2,
      backgroundColor: colors.border,
      alignSelf: "center",
      marginBottom: 24,
    },
    titleRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 14,
      marginBottom: 20,
    },
    iconPreview: {
      width: 52,
      height: 52,
      borderRadius: 16,
      alignItems: "center",
      justifyContent: "center",
    },
    sheetTitle: {
      fontSize: 22,
      fontWeight: "900",
      color: colors.foreground,
    },
    sheetSub: {
      fontSize: 13,
      color: colors.mutedForeground,
      marginTop: 2,
    },
    input: {
      borderWidth: 1.5,
      borderColor: colors.border,
      borderRadius: 16,
      padding: 14,
      fontSize: 16,
      color: colors.foreground,
      backgroundColor: colors.background,
      marginBottom: 16,
    },
    sectionLabel: {
      fontSize: 12,
      fontWeight: "700",
      color: colors.mutedForeground,
      textTransform: "uppercase",
      letterSpacing: 0.8,
      marginBottom: 10,
    },
    difficultyRow: {
      flexDirection: "row",
      gap: 8,
      marginBottom: 18,
    },
    diffBtn: {
      flex: 1,
      alignItems: "center",
      paddingVertical: 12,
      borderRadius: 14,
      borderWidth: 2,
      gap: 4,
    },
    diffEmoji: {
      fontSize: 18,
    },
    diffLabel: {
      fontSize: 12,
      fontWeight: "800",
    },
    diffPts: {
      fontSize: 10,
      fontWeight: "700",
    },
    iconScroll: {
      marginBottom: 16,
      marginHorizontal: -4,
    },
    iconScrollContent: {
      paddingHorizontal: 4,
      gap: 8,
      flexDirection: "row",
    },
    iconOption: {
      alignItems: "center",
      gap: 5,
      paddingVertical: 6,
      paddingHorizontal: 4,
      borderRadius: 14,
    },
    iconOptionBubble: {
      width: 44,
      height: 44,
      borderRadius: 14,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 2,
      borderColor: "transparent",
    },
    iconOptionLabel: {
      fontSize: 10,
      fontWeight: "700",
      color: colors.mutedForeground,
    },
    iconOptionLabelSelected: {
      color: colors.foreground,
    },
    cameraNote: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      backgroundColor: colors.primary + "12",
      borderRadius: 12,
      padding: 12,
      marginBottom: 18,
      borderWidth: 1,
      borderColor: colors.primary + "25",
    },
    cameraNoteText: {
      fontSize: 12,
      color: colors.primary,
      fontWeight: "600",
      flex: 1,
    },
    addBtn: {
      backgroundColor: colors.primary,
      borderRadius: 16,
      padding: 16,
      alignItems: "center",
    },
    addBtnDisabled: {
      backgroundColor: colors.muted,
    },
    addBtnText: {
      color: colors.primaryForeground,
      fontWeight: "800",
      fontSize: 16,
    },
  });

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Pressable style={{ flex: 1 }} onPress={() => { Keyboard.dismiss(); onClose(); }} />
        <Pressable onPress={Keyboard.dismiss}>
          <View style={styles.sheet}>
            <View style={styles.handle} />

            <View style={styles.titleRow}>
              <View style={[styles.iconPreview, { backgroundColor: selectedIcon.bg }]}>
                <Feather name={selectedIcon.icon as any} size={22} color={selectedIcon.color} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.sheetTitle}>New Task</Text>
                <Text style={styles.sheetSub}>What will you accomplish?</Text>
              </View>
              <TouchableOpacity
                onPress={onClose}
                style={{
                  width: 32, height: 32, borderRadius: 16,
                  backgroundColor: colors.muted,
                  alignItems: "center", justifyContent: "center",
                }}
              >
                <Feather name="x" size={16} color={colors.foreground} />
              </TouchableOpacity>
            </View>

            <TextInput
              ref={inputRef}
              style={styles.input}
              placeholder="e.g. Exercise for 20 minutes"
              placeholderTextColor={colors.mutedForeground}
              value={title}
              onChangeText={setTitle}
              autoFocus
              returnKeyType="done"
              onSubmitEditing={handleAdd}
            />

            <Text style={styles.sectionLabel}>Difficulty & Points</Text>

            <View style={styles.difficultyRow}>
              {DIFFICULTY_OPTIONS.map((opt) => {
                const selected = difficulty === opt.value;
                return (
                  <TouchableOpacity
                    key={opt.value}
                    style={[
                      styles.diffBtn,
                      {
                        backgroundColor: selected ? opt.bg : colors.background,
                        borderColor: selected ? opt.color : colors.border,
                      },
                    ]}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      setDifficulty(opt.value);
                    }}
                    activeOpacity={0.75}
                  >
                    <Text style={styles.diffEmoji}>{opt.emoji}</Text>
                    <Text style={[styles.diffLabel, { color: selected ? opt.color : colors.mutedForeground }]}>
                      {opt.label}
                    </Text>
                    <Text style={[styles.diffPts, { color: selected ? opt.color : colors.mutedForeground }]}>
                      {opt.pts} {opt.pts === 1 ? "pt" : "pts"}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={styles.sectionLabel}>Choose icon</Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.iconScroll}
              contentContainerStyle={styles.iconScrollContent}
            >
              {ICON_OPTIONS.map((opt) => {
                const isSelected = opt.icon === selectedIcon.icon;
                return (
                  <TouchableOpacity
                    key={opt.icon}
                    style={styles.iconOption}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      setSelectedIcon(opt);
                      setIconLockedByUser(true);
                    }}
                    activeOpacity={0.7}
                  >
                    <View
                      style={[
                        styles.iconOptionBubble,
                        { backgroundColor: opt.bg },
                        isSelected && { borderColor: opt.color },
                      ]}
                    >
                      <Feather name={opt.icon as any} size={18} color={opt.color} />
                    </View>
                    <Text style={[styles.iconOptionLabel, isSelected && styles.iconOptionLabelSelected]}>
                      {opt.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <View style={styles.cameraNote}>
              <Feather name="camera" size={14} color={colors.primary} />
              <Text style={styles.cameraNoteText}>
                Photo proof required — camera only, no gallery uploads
              </Text>
            </View>

            <TouchableOpacity
              style={[styles.addBtn, !title.trim() && styles.addBtnDisabled]}
              onPress={handleAdd}
              disabled={!title.trim()}
            >
              <Text style={styles.addBtnText}>Add Task</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </View>
    </Modal>
  );
}
