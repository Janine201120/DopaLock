import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Animated,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Svg, { Circle as SvgCircle, Ellipse, Path, Rect } from "react-native-svg";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ThemeBackground } from "@/components/ThemeBackground";
import { RewardPopup } from "@/components/RewardPopup";
import { type BoostType, useAppContext } from "@/context/AppContext";
import { type ThemeName } from "@/constants/colors";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { useColors } from "@/hooks/useColors";

type ThemeInfo = {
  id: ThemeName;
  name: string;
  emoji: string;
  description: string;
  unlockDay: number;
  preview: [string, string, string];
};

const ALL_THEMES: ThemeInfo[] = [
  { id: "floral", name: "Soft & Floral", emoji: "🌸", description: "Warm beige & lavender", unlockDay: 0, preview: ["#9b8ec4", "#7ab89c", "#f7f2ec"] },
  { id: "forest", name: "Natural Forest", emoji: "🌿", description: "Soft sage & natural green", unlockDay: 0, preview: ["#2d7a4f", "#4aab72", "#eaf2ea"] },
  { id: "default", name: "Classic", emoji: "💜", description: "Clean indigo", unlockDay: 0, preview: ["#4f46e5", "#818cf8", "#f8fafc"] },
  { id: "fruit", name: "Fruit", emoji: "🍓", description: "Bold berry tones", unlockDay: 2, preview: ["#dc2626", "#fb7185", "#fff1f2"] },
  { id: "cleangirl", name: "Clean Girl", emoji: "✨", description: "Warm gold aesthetic", unlockDay: 3, preview: ["#b45309", "#fbbf24", "#fefce8"] },
  { id: "ocean", name: "Ocean", emoji: "🌊", description: "Cool deep blue", unlockDay: 10, preview: ["#0284c7", "#38bdf8", "#f0f9ff"] },
  { id: "soft", name: "Soft Aesthetic", emoji: "🪐", description: "Dreamy purple", unlockDay: 12, preview: ["#7c3aed", "#a78bfa", "#faf5ff"] },
  { id: "minimal", name: "Minimal Dark", emoji: "🌑", description: "Sleek & focused", unlockDay: 14, preview: ["#e4e4e7", "#71717a", "#09090b"] },
  { id: "autumn", name: "Autumn", emoji: "🍂", description: "Warm amber & brown", unlockDay: 15, preview: ["#92400e", "#d97706", "#fffbeb"] },
  { id: "summer", name: "Summer", emoji: "☀️", description: "Sun-kissed yellow", unlockDay: 18, preview: ["#ca8a04", "#fbbf24", "#fffbeb"] },
  { id: "sunset", name: "Sunset", emoji: "🌅", description: "Warm coral & orange", unlockDay: 20, preview: ["#ea580c", "#fb923c", "#fff7ed"] },
  { id: "candy", name: "Candy", emoji: "🍬", description: "Sweet hot pink", unlockDay: 25, preview: ["#ec4899", "#f0abfc", "#fdf4ff"] },
  { id: "christmas", name: "Christmas", emoji: "🎄", description: "Classic red & green", unlockDay: 30, preview: ["#dc2626", "#4ade80", "#fef2f2"] },
];

const BOOST_INFO: Record<BoostType, { name: string; emoji: string; description: string; color: string }> = {
  task_skip:      { name: "Task Skip",      emoji: "⏭️", description: "Skip any task",       color: "#8b5cf6" },
  streak_shield:  { name: "Streak Shield",  emoji: "🛡️", description: "Protects your streak", color: "#0284c7" },
  extra_time:     { name: "Extra Time",     emoji: "⏱️", description: "+30 min access time",  color: "#16a34a" },
  second_chance:  { name: "Second Chance",  emoji: "🔄", description: "Restore a deleted task", color: "#ea580c" },
};

// Mini theme preview component — shows a real mini app UI per theme
function MiniThemePreview({ preview, id, emoji }: { preview: [string, string, string]; id: string; emoji: string }) {
  const [primary, accent, bg] = preview;
  const w = 110; const h = 80;
  const ringR = 14; const cx = 22; const cy = h / 2;
  const circ = 2 * Math.PI * ringR;

  // Theme-specific decoration SVG paths
  const Decoration = () => {
    switch (id) {
      case "floral": return (
        <>
          <Path d="M85 10 Q90 5 95 10 Q100 15 95 20 Q90 25 85 20 Q80 15 85 10Z" fill={accent + "55"} />
          <Path d="M95 55 Q100 50 105 55 Q110 60 105 65 Q100 70 95 65 Q90 60 95 55Z" fill={primary + "40"} />
          <Path d="M70 12 Q72 8 76 12 Q80 16 76 18 Q72 22 70 18 Q66 14 70 12Z" fill={primary + "35"} />
          <Path d="M105 30 Q107 26 110 30 Q113 34 110 37 Q107 40 105 37 Q102 33 105 30Z" fill={accent + "45"} />
        </>
      );
      case "forest": return (
        <>
          <Path d="M80 8 L88 22 L72 22Z" fill={accent + "60"} />
          <Path d="M95 18 L102 30 L88 30Z" fill={primary + "50"} />
          <Path d="M100 55 L108 68 L92 68Z" fill={accent + "50"} />
          <Path d="M78 58 L84 68 L72 68Z" fill={primary + "55"} />
        </>
      );
      case "ocean": return (
        <>
          <Path d={`M60 ${h - 22} Q70 ${h - 30} 80 ${h - 22} Q90 ${h - 14} 110 ${h - 22}`} stroke={primary + "55"} strokeWidth="2.5" fill="none" />
          <Path d={`M60 ${h - 14} Q75 ${h - 22} 90 ${h - 14} Q100 ${h - 8} 110 ${h - 14}`} stroke={accent + "45"} strokeWidth="2" fill="none" />
          <Ellipse cx="100" cy="18" rx="10" ry="5" fill={primary + "25"} />
        </>
      );
      case "fruit": return (
        <>
          <Path d="M80 8 C82 2 88 2 88 8 C88 14 84 18 84 22 C84 18 80 14 80 8Z" fill={accent + "50"} />
          <Path d="M75 14 C75 8 82 6 84 12 C86 18 84 22 84 22 C80 18 75 20 75 14Z" fill={primary + "35"} />
          <SvgCircle cx="100" cy="18" r="8" fill={accent + "45"} />
          <SvgCircle cx="96" cy="60" r="6" fill={primary + "40"} />
          <SvgCircle cx="106" cy="55" r="5" fill={accent + "35"} />
        </>
      );
      case "summer": return (
        <>
          <SvgCircle cx="100" cy="16" r="12" fill={primary + "45"} />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const x1 = 100 + Math.cos(rad) * 13; const y1 = 16 + Math.sin(rad) * 13;
            const x2 = 100 + Math.cos(rad) * 18; const y2 = 16 + Math.sin(rad) * 18;
            return <Path key={i} d={`M${x1} ${y1} L${x2} ${y2}`} stroke={primary + "60"} strokeWidth="2.5" strokeLinecap="round" />;
          })}
        </>
      );
      case "candy": return (
        <>
          <SvgCircle cx="82" cy="12" r="5" fill={primary + "55"} />
          <SvgCircle cx="90" cy="20" r="3" fill={accent + "50"} />
          <SvgCircle cx="100" cy="10" r="4" fill={accent + "45"} />
          <SvgCircle cx="95" cy="62" r="5" fill={primary + "45"} />
          <SvgCircle cx="104" cy="55" r="3.5" fill={accent + "55"} />
          <SvgCircle cx="108" cy="65" r="4" fill={primary + "40"} />
        </>
      );
      case "minimal": return (
        <>
          <Rect x="72" y="10" width="35" height="2" rx="1" fill={primary + "40"} />
          <Rect x="72" y="16" width="24" height="2" rx="1" fill={primary + "25"} />
          <Rect x="72" y="55" width="35" height="2" rx="1" fill={primary + "40"} />
          <Rect x="72" y="61" width="20" height="2" rx="1" fill={primary + "25"} />
        </>
      );
      case "autumn": return (
        <>
          <Path d="M78 8 Q84 4 86 10 Q88 16 82 18 Q76 20 74 14 Q72 8 78 8Z" fill={primary + "50"} />
          <Path d="M96 55 Q102 51 104 57 Q106 63 100 65 Q94 67 92 61 Q90 55 96 55Z" fill={accent + "45"} />
          <Path d="M100 18 L88 28" stroke={primary + "50"} strokeWidth="1.5" />
          <Path d="M92 62 L104 56" stroke={accent + "40"} strokeWidth="1.5" />
        </>
      );
      case "christmas": return (
        <>
          <Path d="M90 8 L96 20 L84 20Z" fill={accent + "70"} />
          <Path d="M88 18 L95 32 L81 32Z" fill={accent + "60"} />
          <Rect x="88" y="32" width="5" height="6" rx="1" fill={primary + "60"} />
          <SvgCircle cx="100" cy="60" r="6" fill={primary + "50"} />
          <SvgCircle cx="107" cy="55" r="4" fill={accent + "55"} />
        </>
      );
      default: return (
        <>
          <SvgCircle cx="97" cy="15" r="7" fill={primary + "30"} />
          <Rect x="78" y="55" width="28" height="4" rx="2" fill={accent + "35"} />
        </>
      );
    }
  };

  return (
    <Svg width={w} height={h} style={{ borderRadius: 8 }}>
      {/* BG */}
      <Rect x="0" y="0" width={w} height={h} rx="8" fill={bg} />
      {/* Top bar strip */}
      <Rect x="0" y="0" width={w} height="12" rx="0" fill={primary + "18"} />
      {/* Progress ring */}
      <SvgCircle cx={cx} cy={cy} r={ringR} stroke={primary + "30"} strokeWidth="3.5" fill="none" />
      <SvgCircle cx={cx} cy={cy} r={ringR}
        stroke={primary}
        strokeWidth="3.5"
        fill="none"
        strokeDasharray={`${circ * 0.62} ${circ}`}
        strokeLinecap="round"
        rotation="-90"
        origin={`${cx}, ${cy}`}
      />
      {/* % text */}
      <Path d="" />
      {/* Mini task card */}
      <Rect x="40" y={cy - 10} width="28" height="20" rx="5" fill={accent + "35"} />
      <Rect x="44" y={cy - 5} width="16" height="3" rx="1.5" fill={accent + "80"} />
      <Rect x="44" y={cy + 1} width="10" height="2" rx="1" fill={primary + "50"} />
      {/* Theme decorations */}
      <Decoration />
    </Svg>
  );
}

function dayBadgeColor(day: number): string {
  if (day <= 5)  return "#ef4444";
  if (day <= 10) return "#0284c7";
  if (day <= 20) return "#8b5cf6";
  return "#d97706";
}

function rewardRowIcon(tier: string, kind: string): string {
  if (kind === "surprise") return "❓";
  if (kind === "theme")    return "🎨";
  if (kind === "boost")    return "⚡";
  if (tier === "rare")     return "⭐";
  return "🎁";
}

function rewardRowName(tier: string): string {
  if (tier === "short")  return "Mystery Reward";
  if (tier === "medium") return "Milestone Boost";
  if (tier === "long")   return "Exclusive Theme";
  return "Special Reward";
}

function rewardRowDesc(tier: string): string {
  if (tier === "short")  return "Small surprise";
  if (tier === "medium") return "Protect your streak";
  if (tier === "long")   return "Unlock a new look";
  return "A very special reward...";
}

export default function RewardsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { t, language, setLanguage } = useLanguage();
  const { themeName, setTheme, unlockedThemes } = useTheme();
  const {
    streak,
    boosts,
    scheduledRewards,
    claimReward,
    useBoost,
    userName,
    userAvatar,
    userPhoto,
    userTitle,
    updateUserName,
    updateUserAvatar,
    updateUserPhoto,
  } = useAppContext();

  const webTopPad = Platform.OS === "web" ? 67 : 0;
  const webBottomPad = Platform.OS === "web" ? 34 : 0;

  const [pendingReward, setPendingReward] = useState<(typeof scheduledRewards)[0] | null>(null);
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(userName);
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);

  const pickProfilePhoto = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (Platform.OS !== "web") {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]?.uri) {
      updateUserPhoto(result.assets[0].uri);
    }
  };

  const AVATAR_OPTIONS = ["🌸", "🌿", "🦋", "🌙", "⭐", "🔥", "🎯", "💫", "🌈", "🦄", "🍀", "🌻", "🎀", "🧘", "🏆", "✨"];

  const pendingRewards = scheduledRewards.filter((r) => !r.claimed);
  const nextReward = pendingRewards[0];
  const daysToNext = nextReward ? Math.max(0, nextReward.day - streak) : null;
  const upcomingList = pendingRewards.slice(0, 4);

  const boostEntries = (Object.entries(boosts) as [BoostType, number][]).filter(([, v]) => v > 0);

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    /* ── Header ─────────────────────────────────── */
    header: {
      paddingTop: insets.top + webTopPad + 12,
      paddingHorizontal: 20,
      paddingBottom: 16,
      flexDirection: "row",
      alignItems: "flex-start",
      justifyContent: "space-between",
    },
    headerLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
    headerIconCircle: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors.primary + "18",
      alignItems: "center",
      justifyContent: "center",
    },
    title: { fontSize: 26, fontWeight: "900", color: colors.foreground },
    bellBtn: {
      width: 40, height: 40, borderRadius: 20,
      backgroundColor: colors.card,
      alignItems: "center", justifyContent: "center",
      borderWidth: 1, borderColor: colors.border,
      marginTop: 4,
    },
    /* ── Profile card ──────────────────────────────── */
    profileCard: {
      marginHorizontal: 16,
      marginBottom: 20,
      borderRadius: colors.radius + 4,
      padding: 16,
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      flexDirection: "row",
      alignItems: "center",
      gap: 14,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.07,
      shadowRadius: 8,
      elevation: 2,
    },
    avatarBtn: {
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: colors.primary + "18",
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 2,
      borderColor: colors.primary + "30",
    },
    avatarEmoji: { fontSize: 30 },
    profileInfo: { flex: 1 },
    profileLabel: {
      fontSize: 11,
      fontWeight: "700",
      color: colors.mutedForeground,
      textTransform: "uppercase",
      letterSpacing: 0.7,
      marginBottom: 4,
    },
    profileNameRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },
    profileName: {
      fontSize: 20,
      fontWeight: "900",
      color: colors.foreground,
    },
    profileInput: {
      fontSize: 20,
      fontWeight: "900",
      color: colors.foreground,
      flex: 1,
      padding: 0,
      borderBottomWidth: 2,
      borderBottomColor: colors.primary,
    },
    profileTitleBadge: {
      marginTop: 6,
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      backgroundColor: colors.primary + "15",
      alignSelf: "flex-start",
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 10,
    },
    profileTitleText: {
      fontSize: 11,
      fontWeight: "700",
      color: colors.primary,
    },
    editBtn: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: colors.muted,
      alignItems: "center",
      justifyContent: "center",
    },
    avatarPickerRow: {
      flexWrap: "wrap",
      flexDirection: "row",
      gap: 10,
      paddingHorizontal: 16,
      paddingBottom: 14,
    },
    avatarOption: {
      width: 46,
      height: 46,
      borderRadius: 23,
      backgroundColor: colors.muted,
      alignItems: "center",
      justifyContent: "center",
    },
    avatarOptionText: { fontSize: 24 },
    avatarPickerLabel: {
      paddingHorizontal: 20,
      paddingTop: 4,
      paddingBottom: 8,
      fontSize: 11,
      fontWeight: "700",
      color: colors.mutedForeground,
      textTransform: "uppercase",
      letterSpacing: 0.7,
    },
    /* ── Next Reward card ─────────────────────────── */
    nextRewardCard: {
      marginHorizontal: 16,
      marginBottom: 20,
      borderRadius: colors.radius + 4,
      padding: 20,
      backgroundColor: colors.primary + "12",
      borderWidth: 1.5,
      borderColor: colors.primary + "35",
      flexDirection: "row",
      alignItems: "center",
      gap: 16,
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 12,
      elevation: 4,
      overflow: "hidden",
    },
    giftCircle: {
      width: 72,
      height: 72,
      borderRadius: 36,
      backgroundColor: colors.primary + "20",
      alignItems: "center",
      justifyContent: "center",
    },
    giftEmoji: { fontSize: 36 },
    nextRewardRight: { flex: 1 },
    nextRewardLabel: {
      fontSize: 11,
      fontWeight: "700",
      color: colors.mutedForeground,
      textTransform: "uppercase",
      letterSpacing: 0.8,
      marginBottom: 2,
    },
    nextRewardTitle: {
      fontSize: 20,
      fontWeight: "900",
      color: colors.foreground,
      marginBottom: 4,
    },
    nextRewardSub: {
      fontSize: 13,
      color: colors.mutedForeground,
      fontWeight: "500",
    },
    inDaysBadge: {
      position: "absolute",
      top: 14,
      right: 14,
      backgroundColor: colors.warning + "22",
      borderRadius: 12,
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderWidth: 1,
      borderColor: colors.warning + "40",
    },
    inDaysText: {
      fontSize: 12,
      fontWeight: "800",
      color: colors.warning,
    },
    claimNowBtn: {
      marginTop: 10,
      backgroundColor: colors.primary,
      borderRadius: 16,
      paddingHorizontal: 16,
      paddingVertical: 8,
      alignSelf: "flex-start",
    },
    claimNowText: {
      fontSize: 13,
      fontWeight: "800",
      color: colors.primaryForeground,
    },
    /* ── Section labels ───────────────────────────── */
    sectionLabel: {
      paddingHorizontal: 20,
      paddingBottom: 10,
      paddingTop: 4,
      fontSize: 11,
      fontWeight: "700",
      color: colors.mutedForeground,
      textTransform: "uppercase",
      letterSpacing: 1,
    },
    /* ── Upcoming rewards card ────────────────────── */
    upcomingCard: {
      marginHorizontal: 16,
      marginBottom: 20,
      backgroundColor: colors.card,
      borderRadius: colors.radius + 4,
      borderWidth: 1,
      borderColor: colors.border,
      overflow: "hidden",
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 8,
      elevation: 2,
    },
    upcomingRow: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingVertical: 14,
      gap: 14,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    upcomingRowLast: {
      borderBottomWidth: 0,
    },
    dayBadge: {
      minWidth: 52,
      paddingHorizontal: 8,
      paddingVertical: 5,
      borderRadius: 10,
      alignItems: "center",
      justifyContent: "center",
    },
    dayBadgeNum: {
      fontSize: 15,
      fontWeight: "900",
      color: "#fff",
    },
    dayBadgeLabel: {
      fontSize: 9,
      fontWeight: "700",
      color: "#fff",
      opacity: 0.9,
    },
    rewardIconCircle: {
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: "center",
      justifyContent: "center",
    },
    rewardTextGroup: { flex: 1 },
    rewardName: {
      fontSize: 14,
      fontWeight: "700",
      color: colors.foreground,
    },
    rewardDesc: {
      fontSize: 12,
      color: colors.mutedForeground,
      marginTop: 2,
      fontWeight: "500",
    },
    noUpcomingBox: {
      alignItems: "center",
      paddingVertical: 28,
      gap: 8,
    },
    noUpcomingText: {
      fontSize: 14,
      color: colors.mutedForeground,
      textAlign: "center",
    },
    /* ── Boosts ───────────────────────────────────── */
    boostsGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      paddingHorizontal: 12,
      gap: 10,
      marginBottom: 20,
    },
    boostCard: {
      flex: 1,
      minWidth: "45%",
      borderRadius: colors.radius,
      padding: 14,
      borderWidth: 1.5,
      gap: 4,
    },
    boostCardTop: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 6,
    },
    boostEmojiCircle: {
      width: 38,
      height: 38,
      borderRadius: 12,
      alignItems: "center",
      justifyContent: "center",
    },
    boostEmoji: { fontSize: 20 },
    boostCountBadge: {
      minWidth: 26,
      height: 26,
      borderRadius: 13,
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: 6,
    },
    boostCountText: {
      fontSize: 13,
      fontWeight: "900",
      color: "#fff",
    },
    boostName: {
      fontSize: 13,
      fontWeight: "800",
      color: colors.foreground,
    },
    boostDesc: {
      fontSize: 11,
      color: colors.mutedForeground,
      fontWeight: "500",
    },
    emptyBoostsBox: {
      marginHorizontal: 16,
      marginBottom: 20,
      backgroundColor: colors.card,
      borderRadius: colors.radius,
      padding: 24,
      alignItems: "center",
      borderWidth: 1,
      borderColor: colors.border,
      gap: 8,
    },
    emptyBoostsText: {
      fontSize: 14,
      color: colors.mutedForeground,
      textAlign: "center",
    },
    /* ── Themes ─────────────────────────────────── */
    themeGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      paddingHorizontal: 12,
      gap: 10,
      marginBottom: 16,
    },
    themeCard: {
      width: "47%",
      borderRadius: colors.radius,
      padding: 12,
      borderWidth: 2,
      gap: 6,
    },
    themeTop: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    themeEmoji: { fontSize: 22 },
    themeBadge: {
      paddingHorizontal: 7,
      paddingVertical: 2,
      borderRadius: 8,
    },
    themeBadgeText: {
      fontSize: 9,
      fontWeight: "800",
      textTransform: "uppercase",
      letterSpacing: 0.4,
    },
    themePreviewRow: {
      flexDirection: "row",
      gap: 4,
    },
    themePreviewDot: {
      width: 18,
      height: 18,
      borderRadius: 9,
      borderWidth: 1,
      borderColor: "rgba(0,0,0,0.08)",
    },
    themeName: {
      fontSize: 13,
      fontWeight: "800",
      color: colors.foreground,
    },
    themeDesc: {
      fontSize: 11,
      color: colors.mutedForeground,
      fontWeight: "500",
    },
    themeUnlockNote: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      paddingTop: 6,
    },
    themeUnlockText: {
      fontSize: 10,
      color: colors.mutedForeground,
      fontWeight: "600",
    },
  });

  return (
    <View style={styles.container}>
      <ThemeBackground />
      <RewardPopup
        reward={pendingReward}
        onClaim={(day) => {
          claimReward(day);
          setPendingReward(null);
        }}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + webBottomPad + 80 }}
      >
        {/* ── Header ─────────────────────────────── */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.headerIconCircle}>
              <Feather name="gift" size={18} color={colors.primary} />
            </View>
            <Text style={styles.title}>Rewards</Text>
          </View>
          <View style={{ flexDirection: "row", gap: 8 }}>
            <TouchableOpacity style={styles.bellBtn}>
              <Feather name="bell" size={18} color={colors.mutedForeground} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.bellBtn}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                router.push("/app-settings");
              }}
            >
              <Feather name="settings" size={18} color={colors.mutedForeground} />
            </TouchableOpacity>
          </View>
        </View>

        {/* ── Profile card ───────────────────────── */}
        <Text style={styles.sectionLabel}>{t.profile_section}</Text>
        <View style={styles.profileCard}>
          <View style={{ alignItems: "center", gap: 6 }}>
            <TouchableOpacity
              style={styles.avatarBtn}
              onPress={() => {
                Haptics.selectionAsync();
                setShowAvatarPicker((v) => !v);
              }}
            >
              {userPhoto ? (
                <Image
                  source={{ uri: userPhoto }}
                  style={{ width: 64, height: 64, borderRadius: 32 }}
                  resizeMode="cover"
                />
              ) : (
                <Text style={styles.avatarEmoji}>{userAvatar}</Text>
              )}
            </TouchableOpacity>
            <TouchableOpacity
              onPress={pickProfilePhoto}
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 4,
                backgroundColor: colors.secondary,
                paddingHorizontal: 8,
                paddingVertical: 4,
                borderRadius: 10,
              }}
            >
              <Feather name="image" size={11} color={colors.primary} />
              <Text style={{ fontSize: 10, color: colors.primary, fontWeight: "700" }}>
                {userPhoto ? "Change Photo" : "Add Photo"}
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileLabel}>Your name</Text>
            <View style={styles.profileNameRow}>
              {editingName ? (
                <TextInput
                  style={styles.profileInput}
                  value={nameInput}
                  onChangeText={setNameInput}
                  autoFocus
                  returnKeyType="done"
                  onSubmitEditing={() => {
                    updateUserName(nameInput);
                    setEditingName(false);
                  }}
                  onBlur={() => {
                    updateUserName(nameInput);
                    setEditingName(false);
                  }}
                  maxLength={20}
                  placeholder="Enter your name"
                  placeholderTextColor={colors.mutedForeground}
                />
              ) : (
                <Text style={styles.profileName}>{userName}</Text>
              )}
              <TouchableOpacity
                style={styles.editBtn}
                onPress={() => {
                  if (editingName) {
                    updateUserName(nameInput);
                    setEditingName(false);
                  } else {
                    setNameInput(userName);
                    setEditingName(true);
                  }
                }}
              >
                <Feather name={editingName ? "check" : "edit-2"} size={13} color={colors.mutedForeground} />
              </TouchableOpacity>
            </View>
            <View style={styles.profileTitleBadge}>
              <Feather name="star" size={10} color={colors.primary} />
              <Text style={styles.profileTitleText}>{userTitle} · {streak}🔥</Text>
            </View>
          </View>
        </View>

        {/* ── Avatar picker (expandable) ──────────── */}
        {showAvatarPicker && (
          <>
            <Text style={styles.avatarPickerLabel}>Choose Avatar</Text>
            <View style={styles.avatarPickerRow}>
              {AVATAR_OPTIONS.map((emoji) => (
                <TouchableOpacity
                  key={emoji}
                  style={[
                    styles.avatarOption,
                    userAvatar === emoji && { backgroundColor: colors.primary + "25", borderWidth: 2, borderColor: colors.primary },
                  ]}
                  onPress={() => {
                    Haptics.selectionAsync();
                    updateUserAvatar(emoji);
                    setShowAvatarPicker(false);
                  }}
                >
                  <Text style={styles.avatarOptionText}>{emoji}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}

        {/* ── Language section ──────────────────── */}
        <Text style={styles.sectionLabel}>{t.language_section}</Text>
        <View style={{
          marginHorizontal: 16,
          marginBottom: 20,
          borderRadius: colors.radius + 4,
          backgroundColor: colors.card,
          borderWidth: 1,
          borderColor: colors.border,
          flexDirection: "row",
          overflow: "hidden",
        }}>
          {(["en", "de"] as const).map((lang, idx) => {
            const isActive = language === lang;
            return (
              <TouchableOpacity
                key={lang}
                style={{
                  flex: 1,
                  paddingVertical: 14,
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: isActive ? colors.primary : "transparent",
                  borderLeftWidth: idx > 0 ? 1 : 0,
                  borderLeftColor: colors.border,
                  gap: 4,
                  flexDirection: "row",
                }}
                onPress={() => {
                  Haptics.selectionAsync();
                  setLanguage(lang);
                }}
              >
                <Text style={{ fontSize: 16 }}>{lang === "en" ? "🇬🇧" : "🇩🇪"}</Text>
                <Text style={{
                  fontSize: 14,
                  fontWeight: "700",
                  color: isActive ? colors.primaryForeground : colors.foreground,
                  marginLeft: 6,
                }}>
                  {lang === "en" ? t.english : t.german}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* ── Next Reward hero card ──────────────── */}
        {nextReward ? (
          <View style={styles.nextRewardCard}>
            <View style={styles.giftCircle}>
              <Text style={styles.giftEmoji}>🎁</Text>
            </View>
            <View style={styles.nextRewardRight}>
              <Text style={styles.nextRewardLabel}>{t.next_reward}</Text>
              <Text style={styles.nextRewardTitle}>{t.surprise_reward}</Text>
              <Text style={styles.nextRewardSub}>{t.keep_streak}</Text>
              {daysToNext === 0 ? (
                <TouchableOpacity
                  style={styles.claimNowBtn}
                  onPress={() => {
                    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                    setPendingReward(nextReward);
                  }}
                >
                  <Text style={styles.claimNowText}>{t.claim_now}</Text>
                </TouchableOpacity>
              ) : null}
            </View>
            {daysToNext !== null && daysToNext > 0 && (
              <View style={styles.inDaysBadge}>
                <Text style={styles.inDaysText}>{t.in_x_days(daysToNext)}</Text>
              </View>
            )}
          </View>
        ) : (
          <View style={[styles.nextRewardCard, { opacity: 0.7 }]}>
            <View style={styles.giftCircle}>
              <Text style={styles.giftEmoji}>🎉</Text>
            </View>
            <View style={styles.nextRewardRight}>
              <Text style={styles.nextRewardLabel}>All Rewards</Text>
              <Text style={styles.nextRewardTitle}>All claimed!</Text>
              <Text style={styles.nextRewardSub}>Amazing discipline! 🏆</Text>
            </View>
          </View>
        )}

        {/* ── Upcoming Rewards ──────────────────── */}
        <Text style={styles.sectionLabel}>{t.upcoming_rewards}</Text>
        <View style={styles.upcomingCard}>
          {upcomingList.length > 0 ? (
            upcomingList.map((r, i) => {
              const badgeColor = dayBadgeColor(r.day);
              const daysLeft = Math.max(0, r.day - streak);
              const icon = rewardRowIcon(r.tier, "surprise");
              const name = rewardRowName(r.tier);
              const desc = rewardRowDesc(r.tier);
              const isLast = i === upcomingList.length - 1;
              return (
                <View key={r.day} style={[styles.upcomingRow, isLast && styles.upcomingRowLast]}>
                  <View style={[styles.dayBadge, { backgroundColor: badgeColor }]}>
                    <Text style={styles.dayBadgeNum}>{r.day}</Text>
                    <Text style={styles.dayBadgeLabel}>days</Text>
                  </View>
                  <View style={[styles.rewardIconCircle, { backgroundColor: badgeColor + "18" }]}>
                    <Text style={{ fontSize: 20 }}>{icon}</Text>
                  </View>
                  <View style={styles.rewardTextGroup}>
                    <Text style={styles.rewardName}>{name}</Text>
                    <Text style={styles.rewardDesc}>{desc}</Text>
                  </View>
                  {daysLeft === 0 ? (
                    <TouchableOpacity
                      onPress={() => {
                        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                        setPendingReward(r);
                      }}
                    >
                      <View style={{ backgroundColor: colors.primary, borderRadius: 12, paddingHorizontal: 10, paddingVertical: 5 }}>
                        <Text style={{ fontSize: 11, fontWeight: "800", color: colors.primaryForeground }}>Claim</Text>
                      </View>
                    </TouchableOpacity>
                  ) : (
                    <Text style={{ fontSize: 11, color: colors.mutedForeground, fontWeight: "700" }}>
                      {daysLeft}d
                    </Text>
                  )}
                </View>
              );
            })
          ) : (
            <View style={styles.noUpcomingBox}>
              <Text style={{ fontSize: 32 }}>🏆</Text>
              <Text style={styles.noUpcomingText}>All rewards collected!</Text>
            </View>
          )}
        </View>

        {/* ── Your Collection ────────────────────── */}
        <Text style={styles.sectionLabel}>YOUR COLLECTION</Text>
        <View style={{
          marginHorizontal: 16,
          marginBottom: 20,
          backgroundColor: colors.card,
          borderRadius: colors.radius + 4,
          borderWidth: 1,
          borderColor: colors.border,
          padding: 16,
          gap: 14,
        }}>
          {/* Unlocked Themes row */}
          <View>
            <Text style={{ fontSize: 11, fontWeight: "700", color: colors.mutedForeground, marginBottom: 10, textTransform: "uppercase", letterSpacing: 0.6 }}>
              🎨 Themes
            </Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
              {ALL_THEMES.filter((th) => unlockedThemes.includes(th.id)).map((th) => {
                const isActive = themeName === th.id;
                return (
                  <TouchableOpacity
                    key={th.id}
                    style={{
                      paddingHorizontal: 12,
                      paddingVertical: 7,
                      borderRadius: 20,
                      backgroundColor: isActive ? th.preview[0] + "25" : th.preview[2],
                      borderWidth: 1.5,
                      borderColor: isActive ? th.preview[0] : "transparent",
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 5,
                    }}
                    onPress={() => {
                      Haptics.selectionAsync();
                      setTheme(th.id);
                    }}
                  >
                    <Text style={{ fontSize: 13 }}>{th.emoji}</Text>
                    <Text style={{ fontSize: 12, fontWeight: "700", color: th.preview[0] }}>
                      {th.name}
                    </Text>
                    {isActive && <Feather name="check" size={11} color={th.preview[0]} />}
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Divider */}
          <View style={{ height: 1, backgroundColor: colors.border }} />

          {/* Boosts row */}
          <View>
            <Text style={{ fontSize: 11, fontWeight: "700", color: colors.mutedForeground, marginBottom: 10, textTransform: "uppercase", letterSpacing: 0.6 }}>
              ⚡ Boosts
            </Text>
            {boostEntries.length > 0 ? (
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                {boostEntries.map(([key, count]) => {
                  const info = BOOST_INFO[key];
                  return (
                    <TouchableOpacity
                      key={key}
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 6,
                        paddingHorizontal: 12,
                        paddingVertical: 7,
                        borderRadius: 20,
                        backgroundColor: info.color + "15",
                        borderWidth: 1.5,
                        borderColor: info.color + "40",
                      }}
                      onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                        useBoost(key);
                      }}
                    >
                      <Text style={{ fontSize: 14 }}>{info.emoji}</Text>
                      <Text style={{ fontSize: 12, fontWeight: "700", color: info.color }}>{info.name}</Text>
                      <View style={{ backgroundColor: info.color, borderRadius: 10, paddingHorizontal: 6, paddingVertical: 1 }}>
                        <Text style={{ fontSize: 10, fontWeight: "900", color: "#fff" }}>×{count}</Text>
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>
            ) : (
              <Text style={{ fontSize: 13, color: colors.mutedForeground }}>
                Earn boosts by hitting reward milestones 🎯
              </Text>
            )}
          </View>
        </View>

        {/* ── Themes ────────────────────────────── */}
        <Text style={styles.sectionLabel}>{t.themes_section}</Text>
        <View style={styles.themeGrid}>
          {ALL_THEMES.map((themeInfo) => {
            const isActive = themeName === themeInfo.id;
            const isUnlocked = unlockedThemes.includes(themeInfo.id);
            const daysLeft = themeInfo.unlockDay === 0 ? 0 : Math.max(0, themeInfo.unlockDay - streak);
            const isSoon = !isUnlocked && daysLeft <= 3 && daysLeft > 0;

            return (
              <TouchableOpacity
                key={themeInfo.id}
                style={[
                  styles.themeCard,
                  {
                    backgroundColor: isActive ? themeInfo.preview[2] + "cc" : colors.card,
                    borderColor: isActive ? themeInfo.preview[0] : colors.border,
                    shadowColor: isActive ? themeInfo.preview[0] : "transparent",
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: isActive ? 0.2 : 0,
                    shadowRadius: 8,
                    elevation: isActive ? 4 : 1,
                    opacity: !isUnlocked && !isSoon ? 0.6 : 1,
                  },
                ]}
                onPress={() => {
                  if (!isUnlocked) return;
                  Haptics.selectionAsync();
                  setTheme(themeInfo.id);
                }}
                disabled={!isUnlocked}
              >
                <View style={styles.themeTop}>
                  <Text style={styles.themeEmoji}>{themeInfo.emoji}</Text>
                  <View style={[styles.themeBadge, {
                    backgroundColor: isActive
                      ? themeInfo.preview[0] + "25"
                      : isUnlocked
                      ? colors.success + "20"
                      : isSoon
                      ? colors.warning + "20"
                      : colors.muted,
                  }]}>
                    <Text style={[styles.themeBadgeText, {
                      color: isActive
                        ? themeInfo.preview[0]
                        : isUnlocked
                        ? colors.success
                        : isSoon
                        ? colors.warning
                        : colors.mutedForeground,
                    }]}>
                      {isActive ? t.active : isUnlocked ? t.free : isSoon ? t.soon : t.locked}
                    </Text>
                  </View>
                </View>

                {/* Mini UI preview */}
                <View style={{
                  borderRadius: colors.radius - 2,
                  overflow: "hidden",
                  marginBottom: 6,
                  borderWidth: 1,
                  borderColor: "rgba(0,0,0,0.06)",
                  alignSelf: "center",
                  width: 110,
                  height: 80,
                }}>
                  <MiniThemePreview
                    preview={themeInfo.preview}
                    id={themeInfo.id}
                    emoji={themeInfo.emoji}
                  />
                </View>

                <Text style={styles.themeName}>{themeInfo.name}</Text>
                <Text style={styles.themeDesc}>{themeInfo.description}</Text>

                {!isUnlocked && (
                  <View style={styles.themeUnlockNote}>
                    <Feather name="lock" size={10} color={colors.mutedForeground} />
                    <Text style={styles.themeUnlockText}>
                      {daysLeft > 0 ? t.days_to_unlock(daysLeft) : `Day ${themeInfo.unlockDay}`}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}
