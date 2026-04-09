import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAppContext } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

export default function TaskDetailScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tasks, completeTask } = useAppContext();
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text style={{ color: colors.mutedForeground }}>Task not found</Text>
      </View>
    );
  }

  const takePhoto = async () => {
    if (Platform.OS === "web") {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.8,
      });
      if (!result.canceled && result.assets[0]) {
        setPhotoUri(result.assets[0].uri);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      return;
    }

    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission needed", "Camera access is required to take proof photos.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setPhotoUri(result.assets[0].uri);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  const pickFromLibrary = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) {
      setPhotoUri(result.assets[0].uri);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  const handleComplete = () => {
    if (!photoUri && task.requiresPhoto) {
      Alert.alert("Photo required", "Please take a photo as proof to complete this task.");
      return;
    }
    setIsSubmitting(true);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    completeTask(task.id, photoUri ?? undefined);
    setTimeout(() => {
      router.back();
    }, 300);
  };

  const webTopPad = Platform.OS === "web" ? 67 : 0;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      paddingTop: insets.top + webTopPad + 8,
      paddingHorizontal: 16,
      paddingBottom: 12,
      gap: 12,
    },
    backBtn: {
      width: 38,
      height: 38,
      borderRadius: 19,
      backgroundColor: colors.muted,
      alignItems: "center",
      justifyContent: "center",
    },
    headerTitle: {
      fontSize: 17,
      fontWeight: "700",
      color: colors.foreground,
      flex: 1,
    },
    content: {
      flex: 1,
    },
    taskInfo: {
      marginHorizontal: 16,
      backgroundColor: colors.card,
      borderRadius: colors.radius,
      padding: 18,
      borderWidth: 1,
      borderColor: colors.border,
      marginBottom: 20,
    },
    taskTitle: {
      fontSize: 20,
      fontWeight: "700",
      color: colors.foreground,
      marginBottom: 8,
    },
    badge: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      backgroundColor: colors.primary + "15",
      alignSelf: "flex-start",
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 20,
    },
    badgeText: {
      fontSize: 12,
      fontWeight: "600",
      color: colors.primary,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: "700",
      color: colors.foreground,
      marginBottom: 12,
      paddingHorizontal: 16,
    },
    photoArea: {
      marginHorizontal: 16,
      borderRadius: colors.radius,
      overflow: "hidden",
      marginBottom: 20,
    },
    photoPreview: {
      width: "100%",
      height: 260,
      resizeMode: "cover",
    },
    changePhotoOverlay: {
      position: "absolute",
      bottom: 12,
      right: 12,
      backgroundColor: "rgba(0,0,0,0.6)",
      paddingHorizontal: 14,
      paddingVertical: 8,
      borderRadius: 20,
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
    },
    changePhotoText: {
      color: "#fff",
      fontSize: 13,
      fontWeight: "600",
    },
    photoPlaceholder: {
      height: 200,
      borderRadius: colors.radius,
      borderWidth: 2,
      borderColor: colors.border,
      borderStyle: "dashed",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.muted,
      gap: 8,
    },
    photoPlaceholderText: {
      fontSize: 14,
      color: colors.mutedForeground,
      fontWeight: "500",
    },
    buttonRow: {
      flexDirection: "row",
      marginHorizontal: 16,
      gap: 10,
      marginBottom: 16,
    },
    photoBtn: {
      flex: 1,
      backgroundColor: colors.secondary,
      borderRadius: colors.radius,
      padding: 14,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      borderWidth: 1,
      borderColor: colors.border,
    },
    photoBtnText: {
      fontSize: 14,
      fontWeight: "600",
      color: colors.primary,
    },
    completeBtn: {
      marginHorizontal: 16,
      backgroundColor:
        !task.requiresPhoto || photoUri ? colors.primary : colors.muted,
      borderRadius: colors.radius,
      padding: 16,
      alignItems: "center",
      marginBottom: insets.bottom + 20,
    },
    completeBtnText: {
      fontSize: 16,
      fontWeight: "700",
      color:
        !task.requiresPhoto || photoUri
          ? colors.primaryForeground
          : colors.mutedForeground,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Feather name="arrow-left" size={18} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Complete Task</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.taskInfo}>
          <Text style={styles.taskTitle}>{task.title}</Text>
          {task.requiresPhoto && (
            <View style={styles.badge}>
              <Feather name="camera" size={12} color={colors.primary} />
              <Text style={styles.badgeText}>Photo proof required</Text>
            </View>
          )}
        </View>

        {task.requiresPhoto && (
          <>
            <Text style={styles.sectionTitle}>Photo Proof</Text>
            <View style={styles.photoArea}>
              {photoUri ? (
                <View>
                  <Image source={{ uri: photoUri }} style={styles.photoPreview} />
                  <TouchableOpacity
                    style={styles.changePhotoOverlay}
                    onPress={takePhoto}
                  >
                    <Feather name="camera" size={14} color="#fff" />
                    <Text style={styles.changePhotoText}>Retake</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View style={styles.photoPlaceholder}>
                  <Feather name="camera" size={36} color={colors.mutedForeground} />
                  <Text style={styles.photoPlaceholderText}>
                    Take a photo to prove completion
                  </Text>
                </View>
              )}
            </View>

            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.photoBtn} onPress={takePhoto}>
                <Feather name="camera" size={16} color={colors.primary} />
                <Text style={styles.photoBtnText}>
                  {Platform.OS === "web" ? "Upload" : "Camera"}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.photoBtn} onPress={pickFromLibrary}>
                <Feather name="image" size={16} color={colors.primary} />
                <Text style={styles.photoBtnText}>Gallery</Text>
              </TouchableOpacity>
            </View>
          </>
        )}

        <TouchableOpacity
          style={styles.completeBtn}
          onPress={handleComplete}
          disabled={isSubmitting}
        >
          <Text style={styles.completeBtnText}>
            {isSubmitting ? "Completing..." : "Mark as Complete"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
