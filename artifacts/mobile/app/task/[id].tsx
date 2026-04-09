import { Feather } from "@expo/vector-icons";
import * as FileSystem from "expo-file-system";
import * as Haptics from "expo-haptics";
import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Alert,
  Animated,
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

type ValidationState = "idle" | "checking" | "accepted" | "rejected";

const API_SERVER_BASE = process.env.EXPO_PUBLIC_DOMAIN
  ? `https://${process.env.EXPO_PUBLIC_DOMAIN}:8080`
  : "http://localhost:8080";

async function uriToBase64(uri: string): Promise<{ base64: string; mimeType: string }> {
  if (Platform.OS === "web") {
    const response = await fetch(uri);
    const blob = await response.blob();
    const mimeType = blob.type || "image/jpeg";
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        const base64 = result.split(",")[1] ?? "";
        resolve({ base64, mimeType });
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  const base64 = await FileSystem.readAsStringAsync(uri, {
    encoding: FileSystem.EncodingType.Base64,
  });
  const ext = uri.split(".").pop()?.toLowerCase() ?? "jpg";
  const mimeType = ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : "image/jpeg";
  return { base64, mimeType };
}

async function validateTaskImage(
  imageUri: string,
  taskTitle: string,
): Promise<{ valid: boolean; reason: string }> {
  const { base64, mimeType } = await uriToBase64(imageUri);

  const response = await fetch(`${API_SERVER_BASE}/api/validate-task`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ imageBase64: base64, mimeType, taskTitle }),
  });

  if (!response.ok) {
    throw new Error(`Server error: ${response.status}`);
  }

  const data = (await response.json()) as { valid: boolean; reason: string };
  return data;
}

export default function TaskDetailScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tasks, completeTask } = useAppContext();
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [validationState, setValidationState] = useState<ValidationState>("idle");
  const [rejectionReason, setRejectionReason] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const pulseAnim = useRef(new Animated.Value(1)).current;

  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text style={{ color: colors.mutedForeground }}>Task not found</Text>
      </View>
    );
  }

  const startPulse = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.06, duration: 500, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      ]),
    ).start();
  };

  const stopPulse = () => {
    pulseAnim.stopAnimation();
    pulseAnim.setValue(1);
  };

  const takePhoto = async () => {
    if (Platform.OS === "web") {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.7,
      });
      if (!result.canceled && result.assets[0]) {
        setPhotoUri(result.assets[0].uri);
        setValidationState("idle");
        setRejectionReason("");
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      return;
    }

    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Camera Access Needed", "Camera access is required to prove task completion.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7,
    });

    if (!result.canceled && result.assets[0]) {
      setPhotoUri(result.assets[0].uri);
      setValidationState("idle");
      setRejectionReason("");
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  const handleComplete = async () => {
    if (!photoUri) {
      Alert.alert("Photo Required", "Take a photo to prove you completed this task.");
      return;
    }

    setValidationState("checking");
    setRejectionReason("");
    startPulse();

    try {
      const result = await validateTaskImage(photoUri, task.title);
      stopPulse();

      if (!result.valid) {
        setValidationState("rejected");
        setRejectionReason("This image does not match your task. Please try again.");
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        return;
      }

      setValidationState("accepted");
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setIsSubmitting(true);
      completeTask(task.id, photoUri);
      setTimeout(() => {
        router.back();
      }, 600);
    } catch (err) {
      stopPulse();
      console.error("AI validation error:", err);
      setValidationState("rejected");
      setRejectionReason("Validation service unavailable. Please check your connection and try again.");
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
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
      marginBottom: 16,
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
      height: 220,
      borderRadius: colors.radius,
      borderWidth: 2,
      borderColor: colors.primary + "40",
      borderStyle: "dashed",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.primary + "08",
      gap: 10,
    },
    photoPlaceholderTitle: {
      fontSize: 15,
      color: colors.primary,
      fontWeight: "700",
    },
    photoPlaceholderSub: {
      fontSize: 12,
      color: colors.mutedForeground,
      textAlign: "center",
      paddingHorizontal: 20,
    },
    cameraBtn: {
      marginHorizontal: 16,
      marginBottom: 14,
      backgroundColor: colors.primary,
      borderRadius: colors.radius,
      padding: 16,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 10,
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 10,
      elevation: 5,
    },
    cameraBtnText: {
      fontSize: 16,
      fontWeight: "800",
      color: colors.primaryForeground,
    },
    validationBox: {
      marginHorizontal: 16,
      marginBottom: 14,
      borderRadius: colors.radius,
      padding: 16,
      alignItems: "flex-start",
      gap: 8,
      flexDirection: "row",
    },
    validationText: {
      fontSize: 14,
      fontWeight: "700",
      flex: 1,
    },
    completeBtn: {
      marginHorizontal: 16,
      borderRadius: colors.radius,
      padding: 16,
      alignItems: "center",
      marginBottom: insets.bottom + 20,
    },
    completeBtnText: {
      fontSize: 16,
      fontWeight: "700",
    },
  });

  const validationBg =
    validationState === "checking"
      ? colors.warning + "18"
      : validationState === "accepted"
      ? colors.success + "18"
      : colors.destructive + "18";

  const validationColor =
    validationState === "checking"
      ? colors.warning
      : validationState === "accepted"
      ? colors.success
      : colors.destructive;

  const validationIcon =
    validationState === "checking"
      ? "loader"
      : validationState === "accepted"
      ? "check-circle"
      : "x-circle";

  const validationMsg =
    validationState === "checking"
      ? "AI is checking your photo..."
      : validationState === "accepted"
      ? "Photo verified! Great work! ✓"
      : rejectionReason || "This image does not match your task. Please try again.";

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Feather name="arrow-left" size={18} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Complete Task</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.taskInfo}>
          <Text style={styles.taskTitle}>{task.title}</Text>
          <View style={styles.badge}>
            <Feather name="camera" size={12} color={colors.primary} />
            <Text style={styles.badgeText}>Photo proof required</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>📸 Take a Photo</Text>
        <View style={styles.photoArea}>
          {photoUri ? (
            <View>
              <Image source={{ uri: photoUri }} style={styles.photoPreview} />
              <TouchableOpacity
                style={styles.changePhotoOverlay}
                onPress={takePhoto}
              >
                <Feather name="camera" size={14} color="#fff" />
                <Text style={styles.changePhotoText}>
                  {Platform.OS === "web" ? "Change" : "Retake"}
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.photoPlaceholder} onPress={takePhoto}>
              <Feather name="camera" size={44} color={colors.primary} />
              <Text style={styles.photoPlaceholderTitle}>
                {Platform.OS === "web" ? "Upload a photo" : "Open Camera"}
              </Text>
              <Text style={styles.photoPlaceholderSub}>
                Tap to prove you completed "{task.title}"
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {validationState !== "idle" && (
          <Animated.View
            style={[
              styles.validationBox,
              { backgroundColor: validationBg, transform: [{ scale: pulseAnim }] },
            ]}
          >
            <Feather name={validationIcon as any} size={20} color={validationColor} />
            <Text style={[styles.validationText, { color: validationColor }]}>
              {validationMsg}
            </Text>
          </Animated.View>
        )}

        {(!photoUri || validationState === "rejected") && (
          <TouchableOpacity style={styles.cameraBtn} onPress={takePhoto}>
            <Feather name="camera" size={20} color={colors.primaryForeground} />
            <Text style={styles.cameraBtnText}>
              {validationState === "rejected"
                ? "Retake Photo"
                : photoUri
                ? "Take Another"
                : Platform.OS === "web"
                ? "Upload Photo"
                : "Open Camera"}
            </Text>
          </TouchableOpacity>
        )}

        {photoUri && validationState !== "rejected" && (
          <TouchableOpacity
            style={[
              styles.completeBtn,
              {
                backgroundColor:
                  validationState === "checking" || isSubmitting
                    ? colors.muted
                    : colors.primary,
              },
            ]}
            onPress={handleComplete}
            disabled={validationState === "checking" || isSubmitting}
          >
            <Text
              style={[
                styles.completeBtnText,
                {
                  color:
                    validationState === "checking" || isSubmitting
                      ? colors.mutedForeground
                      : colors.primaryForeground,
                },
              ]}
            >
              {validationState === "accepted"
                ? "Completing..."
                : validationState === "checking"
                ? "Validating with AI..."
                : "Submit Photo ✓"}
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
}
