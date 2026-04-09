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
function MiniThemePreview({ preview, id, emoji, wide }: { preview: [string, string, string]; id: string; emoji: string; wide?: boolean }) {
  const [primary, accent, bg] = preview;
  const vW = 300; const vH = 120;
  const ringR = 24; const ringCx = 42; const ringCy = vH / 2;
  const circ = 2 * Math.PI * ringR;

  // Full-canvas background decoration — renders BEHIND the UI chrome
  const BgDecoration = () => {
    switch (id) {
      case "floral": return (
        <>
          {/* Full-canvas pink/lavender wash */}
          <Rect x="0" y="0" width="300" height="120" fill="#f9d6ee" opacity="0.55" />
          {/* Large petals scattered across the whole canvas */}
          <Ellipse cx="8" cy="10" rx="28" ry="12" fill="#e879b0" opacity="0.45" transform="rotate(30 8 10)" />
          <Ellipse cx="22" cy="4" rx="24" ry="10" fill="#c084fc" opacity="0.38" transform="rotate(-15 22 4)" />
          <Ellipse cx="155" cy="4" rx="28" ry="11" fill="#f472b6" opacity="0.32" transform="rotate(8 155 4)" />
          <Ellipse cx="265" cy="6" rx="32" ry="13" fill="#e879b0" opacity="0.48" transform="rotate(-22 265 6)" />
          <Ellipse cx="284" cy="22" rx="26" ry="11" fill="#c084fc" opacity="0.42" transform="rotate(38 284 22)" />
          <Ellipse cx="276" cy="55" rx="28" ry="12" fill="#f472b6" opacity="0.38" transform="rotate(-12 276 55)" />
          <Ellipse cx="262" cy="96" rx="32" ry="13" fill="#c084fc" opacity="0.44" transform="rotate(22 262 96)" />
          <Ellipse cx="285" cy="110" rx="26" ry="11" fill="#e879b0" opacity="0.40" transform="rotate(-35 285 110)" />
          <Ellipse cx="10" cy="108" rx="24" ry="10" fill="#f472b6" opacity="0.34" transform="rotate(18 10 108)" />
          {/* Flower centers */}
          <SvgCircle cx="265" cy="6" r="5" fill="#fb7185" opacity="0.75" />
          <SvgCircle cx="276" cy="55" r="4" fill="#d946ef" opacity="0.7" />
          <SvgCircle cx="262" cy="96" r="5" fill="#f472b6" opacity="0.75" />
          <SvgCircle cx="155" cy="4" r="3.5" fill="#e879b0" opacity="0.7" />
        </>
      );
      case "forest": return (
        <>
          {/* Forest green wash */}
          <Rect x="0" y="0" width="300" height="120" fill="#bbf7d0" opacity="0.5" />
          {/* Large leaf shapes across the canvas */}
          <Ellipse cx="270" cy="14" rx="38" ry="16" fill="#15803d" opacity="0.5" transform="rotate(-28 270 14)" />
          <Ellipse cx="248" cy="36" rx="32" ry="14" fill="#16a34a" opacity="0.45" transform="rotate(18 248 36)" />
          <Ellipse cx="284" cy="62" rx="34" ry="15" fill="#15803d" opacity="0.48" transform="rotate(-18 284 62)" />
          <Ellipse cx="258" cy="84" rx="30" ry="13" fill="#4ade80" opacity="0.42" transform="rotate(28 258 84)" />
          <Ellipse cx="272" cy="110" rx="36" ry="15" fill="#16a34a" opacity="0.50" transform="rotate(10 272 110)" />
          <Ellipse cx="152" cy="6" rx="32" ry="13" fill="#4ade80" opacity="0.35" transform="rotate(-5 152 6)" />
          <Ellipse cx="222" cy="14" rx="22" ry="9" fill="#15803d" opacity="0.38" transform="rotate(22 222 14)" />
          <Ellipse cx="228" cy="108" rx="24" ry="10" fill="#16a34a" opacity="0.42" transform="rotate(-18 228 108)" />
          {/* Stem details */}
          <Path d="M264 16 L252 30" stroke="#166534" strokeWidth="2" opacity="0.5" />
          <Path d="M262 86 L250 100" stroke="#166534" strokeWidth="2" opacity="0.5" />
        </>
      );
      case "ocean": return (
        <>
          {/* Ocean blue tint */}
          <Rect x="0" y="0" width="300" height="120" fill="#bae6fd" opacity="0.45" />
          <Rect x="0" y="60" width="300" height="60" fill="#0ea5e9" opacity="0.18" />
          {/* Full-width waves */}
          <Path d="M0 88 Q38 74 75 88 Q113 102 150 88 Q188 74 225 88 Q263 102 300 88 L300 120 L0 120 Z" fill="#0284c7" opacity="0.35" />
          <Path d="M0 98 Q50 84 100 98 Q150 112 200 98 Q250 84 300 98 L300 120 L0 120 Z" fill="#38bdf8" opacity="0.38" />
          <Path d="M0 110 Q60 98 120 110 Q180 122 240 110 Q270 104 300 110" stroke="#0284c7" strokeWidth="2.5" fill="none" opacity="0.5" />
          {/* Sun */}
          <SvgCircle cx="278" cy="20" r="20" fill="#fde68a" opacity="0.45" />
          <SvgCircle cx="278" cy="20" r="12" fill="#fbbf24" opacity="0.55" />
          {/* Bubbles */}
          <SvgCircle cx="258" cy="64" r="8" fill="#38bdf8" opacity="0.55" />
          <SvgCircle cx="275" cy="52" r="6" fill="#7dd3fc" opacity="0.6" />
          <SvgCircle cx="270" cy="76" r="5" fill="#38bdf8" opacity="0.5" />
          <SvgCircle cx="282" cy="70" r="4" fill="#93c5fd" opacity="0.55" />
          <SvgCircle cx="250" cy="48" r="4" fill="#7dd3fc" opacity="0.45" />
        </>
      );
      case "fruit": return (
        <>
          {/* Bright fruit background */}
          <Rect x="0" y="0" width="300" height="120" fill="#ffe4e6" opacity="0.5" />
          {/* Orange */}
          <SvgCircle cx="270" cy="20" r="24" fill="#f97316" opacity="0.75" />
          <SvgCircle cx="270" cy="20" r="15" fill="#fdba74" opacity="0.6" />
          {/* Green apple */}
          <SvgCircle cx="218" cy="10" r="16" fill="#4ade80" opacity="0.7" />
          <Rect x="224" y="0" width="5" height="8" rx="2" fill="#166534" opacity="0.75" />
          {/* Grape cluster */}
          <SvgCircle cx="254" cy="55" r="11" fill="#a855f7" opacity="0.7" />
          <SvgCircle cx="272" cy="50" r="11" fill="#9333ea" opacity="0.7" />
          <SvgCircle cx="263" cy="66" r="11" fill="#a855f7" opacity="0.65" />
          <SvgCircle cx="280" cy="62" r="10" fill="#7c3aed" opacity="0.65" />
          {/* Strawberry */}
          <Ellipse cx="272" cy="94" rx="17" ry="21" fill="#ef4444" opacity="0.75" />
          <Ellipse cx="272" cy="84" rx="10" ry="7" fill="#16a34a" opacity="0.75" />
          {/* Banana */}
          <Path d="M10 6 Q20 18 14 30 Q10 36 8 36 Q6 28 10 16 Q12 10 10 6Z" fill="#fde047" opacity="0.7" />
          {/* Lemon */}
          <Ellipse cx="16" cy="100" rx="16" ry="11" fill="#fef08a" opacity="0.72" transform="rotate(-18 16 100)" />
        </>
      );
      case "cleangirl": return (
        <>
          {/* Warm cream canvas */}
          <Rect x="0" y="0" width="300" height="120" fill="#fef3c7" opacity="0.55" />
          {/* Gold horizontal lines — luxury magazine feel */}
          <Rect x="0" y="32" width="300" height="1.5" fill="#d97706" opacity="0.25" />
          <Rect x="0" y="78" width="300" height="1" fill="#b45309" opacity="0.2" />
          {/* Geometric card — top right */}
          <Rect x="244" y="12" width="52" height="36" rx="6" fill="#fbbf24" opacity="0.28" />
          <Rect x="250" y="20" width="30" height="4" rx="2" fill="#b45309" opacity="0.55" />
          <Rect x="250" y="28" width="20" height="3" rx="1.5" fill="#d97706" opacity="0.45" />
          {/* Diamond shapes */}
          <Path d="M268 70 L278 83 L268 96 L258 83 Z" fill="#fbbf24" opacity="0.42" />
          <Path d="M281 54 L288 63 L281 72 L274 63 Z" fill="#f59e0b" opacity="0.52" />
          {/* Gold dots / stars */}
          <SvgCircle cx="252" cy="52" r="3.5" fill="#fbbf24" opacity="0.8" />
          <SvgCircle cx="262" cy="108" r="2.5" fill="#d97706" opacity="0.7" />
          <SvgCircle cx="290" cy="42" r="2" fill="#fbbf24" opacity="0.65" />
          <SvgCircle cx="286" cy="102" r="2.5" fill="#f59e0b" opacity="0.6" />
          {/* Side accent bars */}
          <Rect x="294" y="0" width="2.5" height="120" fill="#b45309" opacity="0.18" />
        </>
      );
      case "summer": return (
        <>
          <Rect x="0" y="0" width="300" height="120" fill="#fef9c3" opacity="0.55" />
          {/* Large sun */}
          <SvgCircle cx="270" cy="24" r="30" fill="#fde047" opacity="0.42" />
          <SvgCircle cx="270" cy="24" r="20" fill="#facc15" opacity="0.62" />
          <SvgCircle cx="270" cy="24" r="12" fill="#f59e0b" opacity="0.7" />
          {/* Sun rays */}
          {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const x1 = 270 + Math.cos(rad) * 32; const y1 = 24 + Math.sin(rad) * 32;
            const x2 = 270 + Math.cos(rad) * 46; const y2 = 24 + Math.sin(rad) * 46;
            return <Path key={i} d={`M${x1} ${y1} L${x2} ${y2}`} stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" opacity="0.55" />;
          })}
          {/* Wavy bottom */}
          <Path d="M0 100 Q25 90 50 100 Q75 110 100 100 Q125 90 150 100 Q175 110 200 100 Q225 90 250 100 Q275 110 300 100 L300 120 L0 120 Z" fill="#fde047" opacity="0.32" />
        </>
      );
      case "candy": return (
        <>
          <Rect x="0" y="0" width="300" height="120" fill="#fce7f3" opacity="0.55" />
          {/* Large candy bubbles on right */}
          <SvgCircle cx="258" cy="14" r="20" fill="#ec4899" opacity="0.48" />
          <SvgCircle cx="280" cy="36" r="15" fill="#f0abfc" opacity="0.55" />
          <SvgCircle cx="262" cy="52" r="17" fill="#ec4899" opacity="0.44" />
          <SvgCircle cx="282" cy="70" r="14" fill="#f9a8d4" opacity="0.55" />
          <SvgCircle cx="256" cy="86" r="19" fill="#f0abfc" opacity="0.48" />
          <SvgCircle cx="278" cy="106" r="16" fill="#ec4899" opacity="0.52" />
          {/* Accent dots across top */}
          <SvgCircle cx="140" cy="7" r="6" fill="#f472b6" opacity="0.42" />
          <SvgCircle cx="160" cy="12" r="5" fill="#e879f9" opacity="0.38" />
          <SvgCircle cx="175" cy="6" r="4.5" fill="#c026d3" opacity="0.35" />
          <SvgCircle cx="8" cy="20" r="7" fill="#f9a8d4" opacity="0.45" />
          <SvgCircle cx="12" cy="100" r="8" fill="#ec4899" opacity="0.38" />
        </>
      );
      case "minimal": return (
        <>
          {/* Dark background — the bg is already #09090b */}
          <Rect x="230" y="0" width="70" height="120" fill="#27272a" opacity="0.5" />
          {/* Thin geometric lines */}
          <Rect x="230" y="28" width="65" height="1" fill="#e4e4e7" opacity="0.3" />
          <Rect x="238" y="43" width="50" height="0.8" fill="#71717a" opacity="0.5" />
          <Rect x="230" y="58" width="65" height="1" fill="#e4e4e7" opacity="0.32" />
          <Rect x="242" y="73" width="38" height="0.8" fill="#71717a" opacity="0.45" />
          <Rect x="230" y="88" width="65" height="1" fill="#e4e4e7" opacity="0.3" />
          {/* Abstract circle outline */}
          <SvgCircle cx="268" cy="60" r="22" fill="none" stroke="#e4e4e7" strokeWidth="1.5" opacity="0.28" />
          <SvgCircle cx="268" cy="60" r="12" fill="none" stroke="#71717a" strokeWidth="1" opacity="0.38" />
          <SvgCircle cx="268" cy="60" r="3" fill="#e4e4e7" opacity="0.5" />
        </>
      );
      case "autumn": return (
        <>
          <Rect x="0" y="0" width="300" height="120" fill="#fed7aa" opacity="0.4" />
          {/* Falling autumn leaves */}
          <Ellipse cx="268" cy="14" rx="16" ry="7" fill="#92400e" opacity="0.62" transform="rotate(-32 268 14)" />
          <Ellipse cx="280" cy="36" rx="18" ry="8" fill="#d97706" opacity="0.62" transform="rotate(26 280 36)" />
          <Ellipse cx="262" cy="58" rx="17" ry="7" fill="#b45309" opacity="0.58" transform="rotate(-16 262 58)" />
          <Ellipse cx="274" cy="78" rx="20" ry="8" fill="#d97706" opacity="0.62" transform="rotate(42 274 78)" />
          <Ellipse cx="258" cy="100" rx="16" ry="7" fill="#92400e" opacity="0.60" transform="rotate(-22 258 100)" />
          <Ellipse cx="234" cy="8" rx="13" ry="6" fill="#ea580c" opacity="0.50" transform="rotate(18 234 8)" />
          <Ellipse cx="238" cy="112" rx="14" ry="6" fill="#d97706" opacity="0.52" transform="rotate(-38 238 112)" />
          <Ellipse cx="218" cy="60" rx="12" ry="5" fill="#92400e" opacity="0.40" transform="rotate(10 218 60)" />
          {/* Leaf stems */}
          <Path d="M264 16 L254 28" stroke="#78350f" strokeWidth="1.5" opacity="0.5" />
          <Path d="M260 60 L250 72" stroke="#78350f" strokeWidth="1.5" opacity="0.5" />
          <Path d="M256 102 L246 114" stroke="#78350f" strokeWidth="1.5" opacity="0.45" />
        </>
      );
      case "christmas": return (
        <>
          <Rect x="0" y="0" width="300" height="120" fill="#fef2f2" opacity="0.5" />
          {/* Christmas tree */}
          <Path d="M272 14 L290 42 L254 42 Z" fill="#16a34a" opacity="0.72" />
          <Path d="M268 38 L292 72 L248 72 Z" fill="#15803d" opacity="0.72" />
          <Path d="M264 68 L294 108 L240 108 Z" fill="#16a34a" opacity="0.72" />
          <Rect x="262" y="108" width="14" height="10" rx="2" fill="#92400e" opacity="0.72" />
          {/* Star */}
          <SvgCircle cx="272" cy="10" r="7" fill="#fbbf24" opacity="0.92" />
          {/* Ornaments */}
          <SvgCircle cx="264" cy="52" r="6" fill="#ef4444" opacity="0.85" />
          <SvgCircle cx="280" cy="62" r="6" fill="#fbbf24" opacity="0.85" />
          <SvgCircle cx="255" cy="82" r="6" fill="#60a5fa" opacity="0.85" />
          <SvgCircle cx="278" cy="82" r="6" fill="#ef4444" opacity="0.85" />
          <SvgCircle cx="266" cy="94" r="5.5" fill="#fbbf24" opacity="0.85" />
          {/* Snow */}
          <Rect x="0" y="110" width="300" height="10" fill="white" opacity="0.45" />
          <SvgCircle cx="18" cy="8" r="3" fill="white" opacity="0.75" />
          <SvgCircle cx="44" cy="4" r="2" fill="white" opacity="0.65" />
          <SvgCircle cx="130" cy="6" r="2.5" fill="white" opacity="0.6" />
          <SvgCircle cx="190" cy="10" r="2" fill="white" opacity="0.65" />
          <SvgCircle cx="225" cy="5" r="2.5" fill="white" opacity="0.6" />
        </>
      );
      case "soft": return (
        <>
          <Rect x="0" y="0" width="300" height="120" fill="#f3e8ff" opacity="0.6" />
          {/* Dreamy blobs */}
          <SvgCircle cx="262" cy="14" r="38" fill="#7c3aed" opacity="0.18" />
          <SvgCircle cx="284" cy="52" r="30" fill="#a78bfa" opacity="0.22" />
          <SvgCircle cx="258" cy="96" r="34" fill="#7c3aed" opacity="0.18" />
          {/* Ring accents */}
          <SvgCircle cx="268" cy="40" r="12" fill="none" stroke="#a78bfa" strokeWidth="2" opacity="0.4" />
          <SvgCircle cx="258" cy="80" r="8" fill="none" stroke="#7c3aed" strokeWidth="1.5" opacity="0.35" />
          {/* Sparkle dots */}
          <SvgCircle cx="248" cy="34" r="4" fill="#c4b5fd" opacity="0.72" />
          <SvgCircle cx="278" cy="72" r="3.5" fill="#a78bfa" opacity="0.7" />
          <SvgCircle cx="260" cy="108" r="4" fill="#7c3aed" opacity="0.65" />
          <SvgCircle cx="290" cy="28" r="3" fill="#e9d5ff" opacity="0.75" />
          <SvgCircle cx="240" cy="14" r="3" fill="#c4b5fd" opacity="0.6" />
        </>
      );
      case "sunset": return (
        <>
          {/* Sunset gradient bands */}
          <Rect x="0" y="0" width="300" height="30" fill="#fed7aa" opacity="0.55" />
          <Rect x="0" y="22" width="300" height="40" fill="#fb923c" opacity="0.32" />
          <Rect x="0" y="55" width="300" height="40" fill="#ea580c" opacity="0.26" />
          <Rect x="0" y="88" width="300" height="32" fill="#9a3412" opacity="0.22" />
          {/* Sun on horizon */}
          <SvgCircle cx="240" cy="86" r="26" fill="#fbbf24" opacity="0.55" />
          <SvgCircle cx="240" cy="86" r="16" fill="#f59e0b" opacity="0.65" />
          <Rect x="0" y="86" width="300" height="34" fill={bg} opacity="0.35" />
          {/* Horizon glow */}
          <Rect x="0" y="83" width="300" height="3" fill="#fde68a" opacity="0.45" />
          {/* Cloud */}
          <Ellipse cx="80" cy="18" rx="32" ry="11" fill="#fef3c7" opacity="0.55" />
          <Ellipse cx="100" cy="12" rx="24" ry="9" fill="white" opacity="0.5" />
        </>
      );
      default: return (
        <>
          {/* Classic indigo */}
          <Rect x="0" y="0" width="300" height="120" fill="#e0e7ff" opacity="0.45" />
          <SvgCircle cx="268" cy="20" r="34" fill="#4f46e5" opacity="0.16" />
          <SvgCircle cx="268" cy="20" r="18" fill="#6366f1" opacity="0.2" />
          <SvgCircle cx="262" cy="96" r="22" fill="#818cf8" opacity="0.2" />
          <Rect x="246" y="60" width="52" height="3" rx="1.5" fill="#4f46e5" opacity="0.35" />
          <Rect x="254" y="70" width="36" height="2.5" rx="1.25" fill="#818cf8" opacity="0.4" />
          <Rect x="250" y="78" width="44" height="2" rx="1" fill="#4f46e5" opacity="0.28" />
        </>
      );
    }
  };

  return (
    <Svg
      width="100%"
      height="100%"
      viewBox={`0 0 ${vW} ${vH}`}
      preserveAspectRatio="xMidYMid slice"
      style={{ borderRadius: 8 }}
    >
      {/* Base bg */}
      <Rect x="0" y="0" width={vW} height={vH} fill={bg} />
      {/* Theme background pattern — renders BEHIND UI chrome */}
      <BgDecoration />
      {/* Subtle readability veil over card area */}
      <Rect x="76" y="26" width="168" height="64" rx="8" fill="rgba(255,255,255,0.18)" />
      {/* Status bar strip */}
      <Rect x="0" y="0" width={vW} height="16" fill={primary + "20"} />
      {/* Progress ring */}
      <SvgCircle cx={ringCx} cy={ringCy} r={ringR} stroke={primary + "35"} strokeWidth="5.5" fill="none" />
      <SvgCircle cx={ringCx} cy={ringCy} r={ringR}
        stroke={primary}
        strokeWidth="5.5"
        fill="none"
        strokeDasharray={`${circ * 0.62} ${circ}`}
        strokeLinecap="round"
        rotation="-90"
        origin={`${ringCx}, ${ringCy}`}
      />
      {/* Task cards */}
      <Rect x="80" y={ringCy - 22} width="68" height="36" rx="9" fill={accent + "38"} />
      <Rect x="88" y={ringCy - 13} width="38" height="5" rx="2.5" fill={accent} opacity="0.7" />
      <Rect x="88" y={ringCy - 4} width="26" height="4" rx="2" fill={primary} opacity="0.45" />
      <Rect x="88" y={ringCy + 4} width="32" height="3" rx="1.5" fill={primary} opacity="0.28" />
      <Rect x="158" y={ringCy - 22} width="68" height="36" rx="9" fill={primary + "28"} />
      <Rect x="166" y={ringCy - 13} width="38" height="5" rx="2.5" fill={primary} opacity="0.65" />
      <Rect x="166" y={ringCy - 4} width="22" height="4" rx="2" fill={accent} opacity="0.45" />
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
  const { t } = useLanguage();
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
      paddingHorizontal: 16,
      gap: 12,
      marginBottom: 16,
    },
    themeCard: {
      borderRadius: colors.radius + 4,
      padding: 14,
      borderWidth: 2,
      gap: 8,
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

                {/* Mini UI preview — full-width, tall */}
                <View style={{
                  borderRadius: colors.radius,
                  overflow: "hidden",
                  marginBottom: 4,
                  borderWidth: 1,
                  borderColor: "rgba(0,0,0,0.06)",
                  width: "100%",
                  height: 120,
                }}>
                  <MiniThemePreview
                    preview={themeInfo.preview}
                    id={themeInfo.id}
                    emoji={themeInfo.emoji}
                    wide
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
