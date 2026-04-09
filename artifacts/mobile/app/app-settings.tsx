import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  Platform,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ThemeBackground } from "@/components/ThemeBackground";
import { useAppContext } from "@/context/AppContext";
import { type SupportedLanguage, useLanguage } from "@/context/LanguageContext";
import { useColors } from "@/hooks/useColors";

const LANGUAGES: { code: SupportedLanguage; flag: string; label: string }[] = [
  { code: "en", flag: "🇬🇧", label: "English" },
  { code: "de", flag: "🇩🇪", label: "Deutsch" },
  { code: "fr", flag: "🇫🇷", label: "Français" },
  { code: "es", flag: "🇪🇸", label: "Español" },
  { code: "pt", flag: "🇧🇷", label: "Português" },
];

const AVATAR_OPTIONS = ["🌸", "🌿", "🦋", "🌙", "⭐", "🔥", "🎯", "💫", "🌈", "🦄", "🍀", "🌻", "🎀", "🧘", "🏆", "✨"];

export default function AppSettingsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { t, language, setLanguage } = useLanguage();
  const {
    userName, userAvatar, userPhoto, inviteCode,
    updateUserName, updateUserAvatar, updateUserPhoto, streak,
  } = useAppContext();

  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(userName);
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);

  const webTopPad = Platform.OS === "web" ? 67 : 0;
  const webBottomPad = Platform.OS === "web" ? 34 : 0;

  const pickPhoto = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (Platform.OS !== "web") {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.85,
    });
    if (!result.canceled && result.assets[0]?.uri) {
      updateUserPhoto(result.assets[0].uri);
    }
  };

  const shareInvite = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    try {
      await Share.share({
        message: `Join me on FocusLock! 🔥 Use my invite code ${inviteCode} to compete with me and build real discipline together.`,
        title: "FocusLock Invite",
      });
    } catch (_) {}
  };

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    header: {
      paddingTop: insets.top + webTopPad + 8,
      paddingHorizontal: 20,
      paddingBottom: 16,
      flexDirection: "row",
      alignItems: "center",
      gap: 14,
    },
    backBtn: {
      width: 40, height: 40, borderRadius: 20,
      backgroundColor: colors.card,
      alignItems: "center", justifyContent: "center",
      borderWidth: 1, borderColor: colors.border,
    },
    title: { fontSize: 26, fontWeight: "900", color: colors.foreground },
    sectionLabel: {
      paddingHorizontal: 20, paddingBottom: 10, paddingTop: 4,
      fontSize: 11, fontWeight: "700", color: colors.mutedForeground,
      textTransform: "uppercase", letterSpacing: 0.9,
    },
    card: {
      marginHorizontal: 16, marginBottom: 20,
      backgroundColor: colors.card, borderRadius: colors.radius + 4,
      borderWidth: 1, borderColor: colors.border,
      shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.07, shadowRadius: 8, elevation: 2,
    },
  });

  return (
    <View style={styles.container}>
      <ThemeBackground />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + webBottomPad + 40 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Feather name="arrow-left" size={20} color={colors.foreground} />
          </TouchableOpacity>
          <Text style={styles.title}>{t.settings}</Text>
        </View>

        {/* ── Profile ─────────────────────────────── */}
        <Text style={styles.sectionLabel}>{t.profile_section}</Text>
        <View style={[styles.card, { padding: 20 }]}>
          {/* Avatar + Photo */}
          <View style={{ alignItems: "center", gap: 12, marginBottom: 20 }}>
            <View style={{ position: "relative" }}>
              <View style={{
                width: 88, height: 88, borderRadius: 44,
                backgroundColor: colors.primary + "18",
                alignItems: "center", justifyContent: "center",
                borderWidth: 3, borderColor: colors.primary + "30",
              }}>
                {userPhoto ? (
                  <Image
                    source={{ uri: userPhoto }}
                    style={{ width: 84, height: 84, borderRadius: 42 }}
                    resizeMode="cover"
                  />
                ) : (
                  <Text style={{ fontSize: 44 }}>{userAvatar}</Text>
                )}
              </View>
              <TouchableOpacity
                onPress={() => {
                  Haptics.selectionAsync();
                  setShowAvatarPicker((v) => !v);
                }}
                style={{
                  position: "absolute", bottom: 0, right: 0,
                  width: 28, height: 28, borderRadius: 14,
                  backgroundColor: colors.primary,
                  alignItems: "center", justifyContent: "center",
                  borderWidth: 2, borderColor: colors.card,
                }}
              >
                <Text style={{ fontSize: 14 }}>😊</Text>
              </TouchableOpacity>
            </View>
            <View style={{ flexDirection: "row", gap: 8, alignItems: "center" }}>
              <TouchableOpacity
                onPress={pickPhoto}
                style={{
                  flexDirection: "row", alignItems: "center", gap: 6,
                  backgroundColor: colors.secondary,
                  paddingHorizontal: 14, paddingVertical: 8, borderRadius: 16,
                  borderWidth: 1, borderColor: colors.border,
                }}
              >
                <Feather name="image" size={13} color={colors.primary} />
                <Text style={{ fontSize: 13, color: colors.primary, fontWeight: "700" }}>
                  {userPhoto ? t.change_photo : t.add_photo}
                </Text>
              </TouchableOpacity>
              {userPhoto && (
                <TouchableOpacity
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    updateUserPhoto(null);
                  }}
                  style={{
                    flexDirection: "row", alignItems: "center", gap: 5,
                    backgroundColor: colors.destructive + "12",
                    paddingHorizontal: 12, paddingVertical: 8, borderRadius: 16,
                    borderWidth: 1, borderColor: colors.destructive + "30",
                  }}
                >
                  <Feather name="trash-2" size={13} color={colors.destructive} />
                  <Text style={{ fontSize: 13, color: colors.destructive, fontWeight: "700" }}>Remove</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>

          {/* Emoji picker */}
          {showAvatarPicker && (
            <View style={{
              flexDirection: "row", flexWrap: "wrap",
              gap: 10, justifyContent: "center",
              marginBottom: 16,
              backgroundColor: colors.background, borderRadius: 16, padding: 16,
            }}>
              {AVATAR_OPTIONS.map((emoji) => (
                <TouchableOpacity
                  key={emoji}
                  style={{
                    width: 46, height: 46, borderRadius: 23,
                    alignItems: "center", justifyContent: "center",
                    backgroundColor: userAvatar === emoji ? colors.primary + "20" : "transparent",
                    borderWidth: userAvatar === emoji ? 2 : 0,
                    borderColor: colors.primary,
                  }}
                  onPress={() => {
                    Haptics.selectionAsync();
                    updateUserAvatar(emoji);
                    setShowAvatarPicker(false);
                  }}
                >
                  <Text style={{ fontSize: 28 }}>{emoji}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Name */}
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 11, color: colors.mutedForeground, fontWeight: "700", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.6 }}>
                {t.your_name}
              </Text>
              {editingName ? (
                <TextInput
                  style={{
                    borderWidth: 1.5, borderColor: colors.primary,
                    borderRadius: colors.radius, padding: 12,
                    fontSize: 16, color: colors.foreground,
                    backgroundColor: colors.background,
                  }}
                  value={nameInput}
                  onChangeText={setNameInput}
                  autoFocus
                  returnKeyType="done"
                  onSubmitEditing={() => {
                    if (nameInput.trim()) updateUserName(nameInput.trim());
                    setEditingName(false);
                  }}
                />
              ) : (
                <Text style={{ fontSize: 20, fontWeight: "800", color: colors.foreground }}>
                  {userName}
                </Text>
              )}
            </View>
            {editingName ? (
              <TouchableOpacity
                style={{
                  backgroundColor: colors.primary, borderRadius: 14,
                  paddingHorizontal: 14, paddingVertical: 8,
                }}
                onPress={() => {
                  if (nameInput.trim()) updateUserName(nameInput.trim());
                  setEditingName(false);
                }}
              >
                <Text style={{ color: colors.primaryForeground, fontWeight: "700", fontSize: 14 }}>{t.save}</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                onPress={() => {
                  Haptics.selectionAsync();
                  setNameInput(userName);
                  setEditingName(true);
                }}
                style={{
                  width: 36, height: 36, borderRadius: 18,
                  backgroundColor: colors.secondary,
                  alignItems: "center", justifyContent: "center",
                  borderWidth: 1, borderColor: colors.border,
                }}
              >
                <Feather name="edit-2" size={15} color={colors.primary} />
              </TouchableOpacity>
            )}
          </View>

          {/* Level / streak badge */}
          <View style={{
            flexDirection: "row", alignItems: "center", gap: 8, marginTop: 12,
            backgroundColor: colors.primary + "10", padding: 10, borderRadius: 14,
          }}>
            <Text style={{ fontSize: 18 }}>
              {streak >= 60 ? "🏆" : streak >= 21 ? "🛡️" : streak >= 7 ? "⚡" : "⭐"}
            </Text>
            <Text style={{ fontSize: 14, color: colors.primary, fontWeight: "700" }}>
              {streak >= 60 ? "Unstoppable" : streak >= 21 ? "Discipline Mode" : streak >= 7 ? "Consistent" : "Beginner"}
            </Text>
            <Text style={{ fontSize: 13, color: colors.mutedForeground, marginLeft: "auto" }}>
              🔥 {streak} days
            </Text>
          </View>
        </View>

        {/* ── Language ─────────────────────────────── */}
        <Text style={styles.sectionLabel}>{t.language_label}</Text>
        <View style={[styles.card, { padding: 8 }]}>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, padding: 8 }}>
            {LANGUAGES.map((lang) => {
              const isActive = language === lang.code;
              return (
                <TouchableOpacity
                  key={lang.code}
                  style={{
                    flexDirection: "row", alignItems: "center", gap: 8,
                    paddingHorizontal: 14, paddingVertical: 10,
                    borderRadius: 20,
                    backgroundColor: isActive ? colors.primary : colors.secondary,
                    borderWidth: 1.5,
                    borderColor: isActive ? colors.primary : colors.border,
                    minWidth: "44%",
                  }}
                  onPress={() => {
                    Haptics.selectionAsync();
                    setLanguage(lang.code);
                  }}
                >
                  <Text style={{ fontSize: 18 }}>{lang.flag}</Text>
                  <Text style={{
                    fontSize: 14, fontWeight: "700",
                    color: isActive ? colors.primaryForeground : colors.foreground,
                  }}>
                    {lang.label}
                  </Text>
                  {isActive && <Feather name="check" size={14} color={colors.primaryForeground} style={{ marginLeft: "auto" }} />}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* ── Invite Code ─────────────────────────── */}
        <Text style={styles.sectionLabel}>{t.invite_code}</Text>
        <View style={[styles.card, { padding: 16 }]}>
          <Text style={{ fontSize: 13, color: colors.mutedForeground, marginBottom: 14, lineHeight: 20 }}>
            {t.invite_share_msg}
          </Text>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <View style={{
              flex: 1, backgroundColor: colors.primary + "12",
              borderRadius: 16, paddingVertical: 16,
              alignItems: "center",
              borderWidth: 2, borderColor: colors.primary + "30",
            }}>
              <Text style={{ fontSize: 32, fontWeight: "900", color: colors.primary, letterSpacing: 5 }}>
                {inviteCode || "······"}
              </Text>
            </View>
            <TouchableOpacity
              onPress={shareInvite}
              style={{
                backgroundColor: colors.primary, borderRadius: 18,
                paddingHorizontal: 20, paddingVertical: 16,
                alignItems: "center", gap: 6,
              }}
            >
              <Feather name="share-2" size={20} color="#fff" />
              <Text style={{ color: "#fff", fontWeight: "800", fontSize: 13 }}>{t.share}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
