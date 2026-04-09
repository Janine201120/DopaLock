import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useRef, useState } from "react";
import {
  Keyboard,
  Modal,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAppContext } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

type Props = {
  visible: boolean;
  onClose: () => void;
};

export function AddTaskSheet({ visible, onClose }: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { addTask } = useAppContext();
  const [title, setTitle] = useState("");
  const [requiresPhoto, setRequiresPhoto] = useState(false);
  const inputRef = useRef<TextInput>(null);

  const handleAdd = () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    addTask(trimmed, requiresPhoto);
    setTitle("");
    setRequiresPhoto(false);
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
      borderTopLeftRadius: 28,
      borderTopRightRadius: 28,
      paddingTop: 12,
      paddingHorizontal: 20,
      paddingBottom: insets.bottom + 20,
    },
    handle: {
      width: 40,
      height: 4,
      borderRadius: 2,
      backgroundColor: colors.border,
      alignSelf: "center",
      marginBottom: 24,
    },
    title: {
      fontSize: 20,
      fontWeight: "800",
      color: colors.foreground,
      marginBottom: 20,
    },
    input: {
      borderWidth: 1.5,
      borderColor: colors.border,
      borderRadius: colors.radius,
      padding: 14,
      fontSize: 16,
      color: colors.foreground,
      backgroundColor: colors.background,
      marginBottom: 16,
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: 14,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      marginBottom: 20,
    },
    rowLeft: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
    },
    rowLabel: {
      fontSize: 15,
      color: colors.foreground,
      fontWeight: "600",
    },
    rowSub: {
      fontSize: 12,
      color: colors.mutedForeground,
      marginTop: 2,
    },
    addBtn: {
      backgroundColor: colors.primary,
      borderRadius: colors.radius,
      padding: 16,
      alignItems: "center",
    },
    addBtnDisabled: {
      backgroundColor: colors.muted,
    },
    addBtnText: {
      color: colors.primaryForeground,
      fontWeight: "700",
      fontSize: 16,
    },
  });

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={() => { Keyboard.dismiss(); onClose(); }}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={styles.sheet}>
              <View style={styles.handle} />
              <Text style={styles.title}>New Task</Text>
              <TextInput
                ref={inputRef}
                style={styles.input}
                placeholder="What will you accomplish today?"
                placeholderTextColor={colors.mutedForeground}
                value={title}
                onChangeText={setTitle}
                autoFocus
                returnKeyType="done"
                onSubmitEditing={handleAdd}
              />
              <View style={styles.row}>
                <View style={styles.rowLeft}>
                  <Feather name="camera" size={18} color={colors.primary} />
                  <View>
                    <Text style={styles.rowLabel}>Require photo proof</Text>
                    <Text style={styles.rowSub}>Take a photo to confirm completion</Text>
                  </View>
                </View>
                <Switch
                  value={requiresPhoto}
                  onValueChange={setRequiresPhoto}
                  trackColor={{ false: colors.border, true: colors.primary + "80" }}
                  thumbColor={requiresPhoto ? colors.primary : colors.mutedForeground}
                />
              </View>
              <TouchableOpacity
                style={[styles.addBtn, !title.trim() && styles.addBtnDisabled]}
                onPress={handleAdd}
                disabled={!title.trim()}
              >
                <Text style={styles.addBtnText}>Add Task</Text>
              </TouchableOpacity>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}
