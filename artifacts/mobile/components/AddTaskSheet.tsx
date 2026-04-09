import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useEffect, useRef, useState } from "react";
import {
  Keyboard,
  Modal,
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
  CATEGORY_LABEL,
  CATEGORY_POINTS,
  CATEGORY_EMOJI,
  type TaskCategory,
} from "@/utils/taskIcons";

type Props = {
  visible: boolean;
  onClose: () => void;
};

const CATEGORY_BG: Record<TaskCategory, string> = {
  Selftime: "#f3e8ff",
  Cleaning: "#e0f2fe",
  Work:     "#f1f5f9",
  Goals:    "#eef2ff",
  Health:   "#fee2e2",
};

const CATEGORY_COLOR: Record<TaskCategory, string> = {
  Selftime: "#7c3aed",
  Cleaning: "#0284c7",
  Work:     "#475569",
  Goals:    "#4f46e5",
  Health:   "#dc2626",
};

export function AddTaskSheet({ visible, onClose }: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { addTask } = useAppContext();
  const [title, setTitle] = useState("");
  const inputRef = useRef<TextInput>(null);

  const detectedCategory: TaskCategory = title.trim() ? classifyTask(title) : "Goals";
  const iconName = CATEGORY_ICON[detectedCategory];
  const catLabel = CATEGORY_LABEL[detectedCategory];
  const catEmoji = CATEGORY_EMOJI[detectedCategory];
  const catPts = CATEGORY_POINTS[detectedCategory];
  const catBg = CATEGORY_BG[detectedCategory];
  const catColor = CATEGORY_COLOR[detectedCategory];

  useEffect(() => {
    if (!visible) {
      setTitle("");
    }
  }, [visible]);

  const handleAdd = () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    addTask(trimmed);
    setTitle("");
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
    categoryBadge: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      borderRadius: 16,
      padding: 14,
      marginBottom: 16,
    },
    categoryIconCircle: {
      width: 40,
      height: 40,
      borderRadius: 12,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "rgba(255,255,255,0.7)",
    },
    categoryInfo: {
      flex: 1,
    },
    categoryName: {
      fontSize: 15,
      fontWeight: "800",
    },
    categorySub: {
      fontSize: 12,
      marginTop: 1,
      opacity: 0.75,
    },
    ptsBadge: {
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: 10,
      backgroundColor: "rgba(255,255,255,0.65)",
    },
    ptsText: {
      fontSize: 13,
      fontWeight: "800",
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
              <View style={[styles.iconPreview, { backgroundColor: catBg }]}>
                <Feather name={iconName as any} size={22} color={catColor} />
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
              placeholder="e.g. Clean the kitchen"
              placeholderTextColor={colors.mutedForeground}
              value={title}
              onChangeText={setTitle}
              autoFocus
              returnKeyType="done"
              onSubmitEditing={handleAdd}
            />

            {/* Live category + points preview */}
            <View style={[styles.categoryBadge, { backgroundColor: catBg }]}>
              <View style={styles.categoryIconCircle}>
                <Feather name={iconName as any} size={18} color={catColor} />
              </View>
              <View style={styles.categoryInfo}>
                <Text style={[styles.categoryName, { color: catColor }]}>
                  {catEmoji} {catLabel}
                </Text>
                <Text style={[styles.categorySub, { color: catColor }]}>
                  Auto-assigned · tap a category to see more
                </Text>
              </View>
              <View style={styles.ptsBadge}>
                <Text style={[styles.ptsText, { color: catColor }]}>
                  {catPts} {catPts === 1 ? "pt" : "pts"}
                </Text>
              </View>
            </View>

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
