import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useRef, useState } from "react";
import {
  Animated,
  Keyboard,
  Modal,
  Platform,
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
      backgroundColor: "rgba(0,0,0,0.4)",
      justifyContent: "flex-end",
    },
    sheet: {
      backgroundColor: colors.card,
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      paddingTop: 12,
      paddingHorizontal: 20,
      paddingBottom: insets.bottom + 16,
    },
    handle: {
      width: 36,
      height: 4,
      borderRadius: 2,
      backgroundColor: colors.border,
      alignSelf: "center",
      marginBottom: 20,
    },
    title: {
      fontSize: 18,
      fontWeight: "700",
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
      paddingVertical: 12,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      marginBottom: 20,
    },
    rowLeft: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
    },
    rowLabel: {
      fontSize: 15,
      color: colors.foreground,
      fontWeight: "500",
    },
    rowSub: {
      fontSize: 12,
      color: colors.mutedForeground,
      marginTop: 1,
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
              <Text style={styles.title}>Add Task</Text>

              <TextInput
                ref={inputRef}
                style={styles.input}
                placeholder="What needs to be done?"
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
                    <Text style={styles.rowSub}>User must take a photo to complete</Text>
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
