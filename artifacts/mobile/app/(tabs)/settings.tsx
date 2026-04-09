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
import Svg, { Circle as SvgCircle, Ellipse, G, Path, Rect } from "react-native-svg";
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
  { id: "floral",    name: "Soft & Floral", emoji: "🌸", description: "Warm beige & lavender",    unlockDay: 0,  preview: ["#9b8ec4", "#7ab89c", "#f7f2ec"] },
  { id: "forest",    name: "Black Forest",  emoji: "🌲", description: "Deep dark forest vibes",   unlockDay: 0,  preview: ["#3E7A5E", "#4E6F58", "#1E2F23"] },
  { id: "default",   name: "Spring",        emoji: "🌷", description: "Fresh pastels & bloom",    unlockDay: 0,  preview: ["#16a34a", "#86efac", "#f0fdf4"] },
  { id: "fruit",     name: "Fruity",        emoji: "🍓", description: "Bold fruity & fresh",      unlockDay: 0,  preview: ["#dc2626", "#fb7185", "#fff1f2"] },
  { id: "cleangirl", name: "Clean Girl",    emoji: "✨", description: "Warm gold aesthetic",      unlockDay: 0,  preview: ["#b45309", "#fbbf24", "#fefce8"] },
  { id: "ocean",     name: "Ocean",         emoji: "🌊", description: "Cool deep blue waves",     unlockDay: 0,  preview: ["#0284c7", "#38bdf8", "#f0f9ff"] },
  { id: "soft",      name: "Space",         emoji: "🌌", description: "Deep galaxy aesthetic",    unlockDay: 0,  preview: ["#8b5cf6", "#c4b5fd", "#0f0520"] },
  { id: "minimal",   name: "Minimal Dark",  emoji: "🌑", description: "Sleek & focused",          unlockDay: 0,  preview: ["#e4e4e7", "#71717a", "#09090b"] },
  { id: "autumn",    name: "Autumn",        emoji: "🍂", description: "Warm amber & brown",       unlockDay: 0,  preview: ["#d97706", "#fbbf24", "#fffbeb"] },
  { id: "summer",    name: "Summer",        emoji: "☀️", description: "Sun-kissed yellow",        unlockDay: 0,  preview: ["#ca8a04", "#fbbf24", "#fffbeb"] },
  { id: "sunset",    name: "Sunset",        emoji: "🌅", description: "Warm coral & orange",      unlockDay: 0,  preview: ["#ea580c", "#fb923c", "#fff7ed"] },
  { id: "candy",     name: "Candy",         emoji: "🍬", description: "Sweet & playful pastels",  unlockDay: 0,  preview: ["#ec4899", "#f0abfc", "#fdf4ff"] },
  { id: "christmas", name: "Boys",          emoji: "🧢", description: "Cool blue & grey tones",   unlockDay: 0,  preview: ["#1d4ed8", "#60a5fa", "#f0f9ff"] },
];

const BOOST_INFO: Record<BoostType, { name: string; emoji: string; description: string; color: string }> = {
  task_skip:      { name: "Fewer Task",     emoji: "⏭️", description: "Removes hardest task for 1 day",      color: "#8b5cf6" },
  streak_shield:  { name: "Streak Save",    emoji: "🛡️", description: "Protects streak if you miss a day",  color: "#0284c7" },
  easy_mode:      { name: "Easy Mode",      emoji: "⚡", description: "Reduce daily tasks required to 2",   color: "#16a34a" },
  cheat_day:      { name: "Cheat Day",      emoji: "⭐", description: "Mark all tasks done — earn 50% pts", color: "#ea580c" },
};

// Mini theme preview — shows a scaled-down Tasks screen with theme-specific styling
function MiniThemePreview({ preview, id }: { preview: [string, string, string]; id: string; emoji: string; wide?: boolean }) {
  const [,, bg] = preview;

  // Layout constants (all in SVG units, viewBox 300×120)
  const vW = 300; const vH = 120;
  const headerH = 18;
  const navH = 16;
  const navY = vH - navH;
  const ringCx = 38; const ringCy = headerH + (navY - headerH) / 2; // ~61
  const ringR = 21;
  const circ = 2 * Math.PI * ringR;
  const cardZoneX = 82;
  const cardGap = 4;
  const cw = Math.floor((vW - cardZoneX - cardGap) / 2); // ~107
  const card1X = cardZoneX;
  const card2X = cardZoneX + cw + cardGap;
  const labelY = headerH + 3;
  const cardRow1Y = labelY + 9;
  const cardH = 35;
  const cardRow2Y = cardRow1Y + cardH + cardGap;
  const cr = 7;

  // Per-theme config — card colors (4 slots) + text/icon tones
  type TC = { h: string; c1: string; c2: string; c3: string; c4: string; ic: string; tx: string; nb: string; ni: string; lc: string; dark: boolean };
  const T: Record<string, TC> = {
    floral:    { h: "#fce7f3", c1: "#fce4f3", c2: "#fdf5c0", c3: "#ead8f8", c4: "#d4f0e8", ic: "#9b8ec4", tx: "#5c3a5a", nb: "#ede8df", ni: "#9b8ec4", lc: "#9b8d9b", dark: false },
    forest:    { h: "#1a2e1e", c1: "#2F4F3A", c2: "#6B5E4A", c3: "#4E6F58", c4: "#8A7F6B", ic: "#3E7A5E", tx: "#cce8d4", nb: "#1E2F23", ni: "#3E7A5E", lc: "#7aaa8a", dark: true  },
    default:   { h: "#dcfce7", c1: "#dcfce7", c2: "#fce7f3", c3: "#fef9c3", c4: "#e0f7fa", ic: "#16a34a", tx: "#14532d", nb: "#f0fdf4", ni: "#16a34a", lc: "#52a07a", dark: false },
    fruit:     { h: "#ffe4e6", c1: "#fee2e2", c2: "#ffedd5", c3: "#dcfce7", c4: "#fce7f3", ic: "#dc2626", tx: "#7f1d1d", nb: "#fff1f2", ni: "#dc2626", lc: "#b91c1c", dark: false },
    cleangirl: { h: "#f8f0e4", c1: "#fdf8f0", c2: "#f0e4d0", c3: "#fef9c3", c4: "#e8dece", ic: "#b45309", tx: "#713f12", nb: "#fefce8", ni: "#b45309", lc: "#92650a", dark: false },
    ocean:     { h: "#e0f2fe", c1: "#bae6fd", c2: "#7dd3fc", c3: "#dbeafe", c4: "#e0f2fe", ic: "#0284c7", tx: "#0c4a6e", nb: "#f0f9ff", ni: "#0284c7", lc: "#0369a1", dark: false },
    soft:      { h: "#1e0a3c", c1: "#1e1b4b", c2: "#3b1b8a", c3: "#1a0a40", c4: "#2d1069", ic: "#a78bfa", tx: "#c4b5fd", nb: "#0f0520", ni: "#8b5cf6", lc: "#7c5cbf", dark: true  },
    minimal:   { h: "#18181b", c1: "#27272a", c2: "#3f3f46", c3: "#52525b", c4: "#18181b", ic: "#a1a1aa", tx: "#d4d4d8", nb: "#09090b", ni: "#71717a", lc: "#71717a", dark: true  },
    autumn:    { h: "#fef3c7", c1: "#fed7aa", c2: "#d4a96a", c3: "#fef3c7", c4: "#e8c8a0", ic: "#d97706", tx: "#451a03", nb: "#fffbeb", ni: "#92400e", lc: "#92400e", dark: false },
    summer:    { h: "#FAF3E0", c1: "#FCEFE3", c2: "#FADADD", c3: "#EAF4F4", c4: "#FFF1CC", ic: "#D4956A", tx: "#5a3018", nb: "#FAF3E0", ni: "#D4956A", lc: "#a06040", dark: false },
    sunset:    { h: "#ffebd4", c1: "#fed7aa", c2: "#fda4af", c3: "#f5d0fe", c4: "#fecaca", ic: "#ea580c", tx: "#7c2d12", nb: "#fff7ed", ni: "#ea580c", lc: "#c2410c", dark: false },
    candy:     { h: "#fae8ff", c1: "#fce7f3", c2: "#d1fae5", c3: "#fef9c3", c4: "#dbeafe", ic: "#ec4899", tx: "#500724", nb: "#fdf4ff", ni: "#ec4899", lc: "#c026d3", dark: false },
    christmas: { h: "#dbeafe", c1: "#bfdbfe", c2: "#d1d5db", c3: "#bbf7d0", c4: "#e5e7eb", ic: "#1d4ed8", tx: "#1e3a8a", nb: "#f0f9ff", ni: "#1d4ed8", lc: "#1e40af", dark: false },
  };
  const cfg = T[id] ?? T.default;

  // Background decoration — renders behind the UI chrome
  const BgDecoration = () => {
    switch (id) {
      case "floral": return (
        <>
          <Rect x="0" y="0" width="300" height="120" fill="#f9d6ee" opacity="0.4" />
          <Ellipse cx="8"  cy="9"   rx="22" ry="9"  fill="#e879b0" opacity="0.38" transform="rotate(30 8 9)"    />
          <Ellipse cx="265" cy="5"  rx="26" ry="11" fill="#e879b0" opacity="0.42" transform="rotate(-22 265 5)" />
          <Ellipse cx="284" cy="20" rx="22" ry="9"  fill="#c084fc" opacity="0.36" transform="rotate(38 284 20)" />
          <Ellipse cx="278" cy="54" rx="24" ry="10" fill="#f472b6" opacity="0.34" transform="rotate(-12 278 54)"/>
          <Ellipse cx="264" cy="96" rx="26" ry="11" fill="#c084fc" opacity="0.40" transform="rotate(22 264 96)" />
          <Ellipse cx="8"  cy="110" rx="20" ry="8"  fill="#f472b6" opacity="0.30" transform="rotate(18 8 110)"  />
          <SvgCircle cx="265" cy="5"  r="4.5" fill="#fb7185" opacity="0.7"  />
          <SvgCircle cx="278" cy="54" r="3.5" fill="#d946ef" opacity="0.65" />
          <SvgCircle cx="264" cy="96" r="4.5" fill="#f472b6" opacity="0.7"  />
        </>
      );
      case "forest": return (() => {
        // Real leaf shape helper: pointed oval centered at origin
        const lp = (hw: number, hh: number) =>
          `M 0 ${-hh} C ${hw} ${-hh*0.44} ${hw} ${hh*0.44} 0 ${hh} C ${-hw} ${hh*0.44} ${-hw} ${-hh*0.44} 0 ${-hh} Z`;
        // Midrib helper
        const mid = (hh: number) => `M 0 ${-hh*0.8} L 0 ${hh*0.8}`;
        const L1 = "#152619"; // bg layer — darkest
        const L2 = "#2A5C3A"; // mid layer
        const L3 = "#3B6B4A"; // lighter mid
        const L4 = "#4E7A5C"; // foreground accent
        return (
          <>
            {/* Dark base tint */}
            <Rect x="0" y="0" width="300" height="120" fill="#111e15" opacity="0.55" />

            {/* ── LAYER 1: Background (very soft, large) ── */}
            <Path d={lp(18,46)} fill={L1} opacity="0.20" transform="translate(292 8) rotate(-38)"  />
            <Path d={lp(16,40)} fill={L1} opacity="0.18" transform="translate(296 62) rotate(22)"  />
            <Path d={lp(17,43)} fill={L1} opacity="0.17" transform="translate(290 110) rotate(-50)" />
            <Path d={lp(16,40)} fill={L1} opacity="0.17" transform="translate(6 14) rotate(35)"     />
            <Path d={lp(15,38)} fill={L1} opacity="0.15" transform="translate(4 96) rotate(-28)"    />

            {/* ── LAYER 2: Mid leaves (main canopy, clearly visible) ── */}
            {/* Right side */}
            <Path d={lp(12,30)} fill={L2} opacity="0.52" transform="translate(278 5) rotate(-48)"  />
            <Path d={mid(30)}   stroke={L2} strokeWidth="0.5" opacity="0.25" transform="translate(278 5) rotate(-48)"  />
            <Path d={lp(11,28)} fill={L3} opacity="0.48" transform="translate(294 24) rotate(26)"  />
            <Path d={mid(28)}   stroke={L3} strokeWidth="0.5" opacity="0.25" transform="translate(294 24) rotate(26)"  />
            <Path d={lp(13,32)} fill={L2} opacity="0.50" transform="translate(284 48) rotate(-20)" />
            <Path d={mid(32)}   stroke={L2} strokeWidth="0.5" opacity="0.25" transform="translate(284 48) rotate(-20)" />
            <Path d={lp(11,28)} fill={L3} opacity="0.46" transform="translate(294 72) rotate(38)"  />
            <Path d={lp(12,30)} fill={L2} opacity="0.48" transform="translate(280 98) rotate(-26)"  />
            <Path d={lp(11,27)} fill={L3} opacity="0.44" transform="translate(292 116) rotate(18)" />
            {/* Left side */}
            <Path d={lp(11,28)} fill={L2} opacity="0.50" transform="translate(14 6) rotate(44)"    />
            <Path d={mid(28)}   stroke={L2} strokeWidth="0.5" opacity="0.25" transform="translate(14 6) rotate(44)"    />
            <Path d={lp(10,26)} fill={L3} opacity="0.45" transform="translate(4 28) rotate(-32)"   />
            <Path d={lp(12,30)} fill={L2} opacity="0.48" transform="translate(18 56) rotate(52)"   />
            <Path d={lp(10,25)} fill={L3} opacity="0.42" transform="translate(6 84) rotate(-40)"   />
            <Path d={lp(11,27)} fill={L2} opacity="0.46" transform="translate(16 112) rotate(28)"  />

            {/* ── LAYER 3: Foreground accents (sharp, identity) ── */}
            <Path d={lp(8,20)}  fill={L4} opacity="0.68" transform="translate(272 4) rotate(-58)"  />
            <Path d={mid(20)}   stroke={L4} strokeWidth="0.6" opacity="0.40" transform="translate(272 4) rotate(-58)"  />
            <Path d={lp(7,18)}  fill={L4} opacity="0.62" transform="translate(292 18) rotate(32)"  />
            <Path d={lp(8,20)}  fill={L4} opacity="0.65" transform="translate(280 40) rotate(-24)" />
            <Path d={lp(7,18)}  fill={L4} opacity="0.60" transform="translate(10 5) rotate(50)"    />
            <Path d={mid(18)}   stroke={L4} strokeWidth="0.6" opacity="0.40" transform="translate(10 5) rotate(50)"    />
            <Path d={lp(7,18)}  fill={L4} opacity="0.58" transform="translate(4 30) rotate(-36)"   />
            <Path d={lp(8,20)}  fill={L4} opacity="0.62" transform="translate(282 112) rotate(40)" />
            <Path d={lp(7,18)}  fill={L4} opacity="0.60" transform="translate(12 114) rotate(-42)" />

            {/* Vine stems */}
            <Path d="M300 0 Q275 30 285 60 Q295 90 278 120" stroke={L3} strokeWidth="1.2" fill="none" opacity="0.30" />
            <Path d="M0 0 Q22 28 14 58 Q6 88 20 120"        stroke={L3} strokeWidth="1.2" fill="none" opacity="0.28" />
          </>
        );
      })();
      case "default": {
        const lf = (cx: number, cy: number, len: number, w: number, a: number) => {
          const r = (a * Math.PI) / 180; const [co, si] = [Math.cos(r), Math.sin(r)];
          const [tx, ty] = [cx+co*len, cy+si*len]; const [bx, by] = [cx-co*len, cy-si*len];
          const [px, py] = [-si*w, co*w];
          return `M${bx} ${by} Q${cx+px} ${cy+py} ${tx} ${ty} Q${cx-px} ${cy-py} ${bx} ${by} Z`;
        };
        return (
          <>
            <Rect x="0" y="0" width="300" height="120" fill="#F8F5E6" opacity="0.90" />
            {/* Blossom branch — top-left */}
            <Path d="M -4 -3 Q 12 22 18 62"   stroke="#6A8840" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.75" />
            <Path d="M 6 20 Q 26 10 44 18"    stroke="#6A8840" strokeWidth="2"   strokeLinecap="round" fill="none" opacity="0.72" />
            <Path d="M 10 38 Q 26 28 38 35"   stroke="#6A8840" strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.68" />
            {/* Blossom flowers */}
            <SvgCircle cx="44" cy="20" r="6" fill="#F8B8C4" opacity="0.85" />
            <SvgCircle cx="44" cy="20" r="2" fill="#F8D840" opacity="0.90" />
            <SvgCircle cx="30" cy=" 8" r="5" fill="#F8B8C4" opacity="0.80" />
            <SvgCircle cx="30" cy=" 8" r="1.8" fill="#F8D840" opacity="0.90" />
            <SvgCircle cx="28" cy="40" r="5.5" fill="#F8B8C4" opacity="0.78" />
            <SvgCircle cx="28" cy="40" r="2" fill="#F8D840" opacity="0.90" />
            {/* Falling petals */}
            <Ellipse cx="90"  cy="16" rx="2.5" ry="4" fill="#F8B8C4" opacity="0.50" transform="rotate(28 90 16)" />
            <Ellipse cx="145" cy="28" rx="2.5" ry="4" fill="#F8B8C4" opacity="0.42" transform="rotate(-18 145 28)" />
            {/* Sun + clouds */}
            <SvgCircle cx="242" cy="18" r="22" fill="#FAE890" opacity="0.38" />
            <SvgCircle cx="242" cy="18" r="14" fill="#F8C848" opacity="0.72" />
            <SvgCircle cx="220" cy="28" r="12" fill="#F4EDD8" opacity="0.62" />
            <SvgCircle cx="232" cy="22" r="15" fill="#F4EDD8" opacity="0.58" />
            <SvgCircle cx="248" cy="30" r="11" fill="#F4EDD8" opacity="0.55" />
            {/* Lemonade glass — right edge */}
            <Path d="M 272 32 L 270 86 L 292 86 L 290 32 Z" fill="#DDF0C8" opacity="0.42" />
            <Path d="M 272 32 L 270 86 L 292 86 L 290 32 Z" stroke="#A8D878" strokeWidth="1.2" fill="none" opacity="0.72" />
            <SvgCircle cx="281" cy="52" r="9" fill="#F8E040" opacity="0.82" />
            <SvgCircle cx="281" cy="52" r="6" fill="#FBF070" opacity="0.88" />
            <Path d="M 289 88 L 291 18" stroke="#F4A0A8" strokeWidth="1.8" strokeLinecap="round" opacity="0.70" />
            {/* Lavender — left lower */}
            {[0,8,16].map((dx, i) => (
              <G key={i} transform={`translate(${dx}, 0)`}>
                <Path d="M 6 118 Q 7 96 6 82" stroke="#80A840" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.65" />
                {[-10,-4,2,8,14].map((dy2, j) => (
                  <Ellipse key={j} cx={j%2===0 ? 8 : 4} cy={dy2+118} rx="2" ry="3" fill="#B890DC"
                    opacity="0.68" transform={`rotate(${j%2===0 ? 12 : -12} ${j%2===0?8:4} ${dy2+118})`} />
                ))}
              </G>
            ))}
            {/* Daisies — bottom */}
            <SvgCircle cx="150" cy="112" r="10" fill="#FAFAFA" opacity="0.80" />
            <SvgCircle cx="150" cy="112" r="5"  fill="#F8D840" opacity="0.90" />
            <SvgCircle cx="178" cy="115" r="8"  fill="#FAFAFA" opacity="0.72" />
            <SvgCircle cx="178" cy="115" r="4"  fill="#F8D840" opacity="0.85" />
            <SvgCircle cx="220" cy="110" r="7"  fill="#F4A0B8" opacity="0.65" />
            <SvgCircle cx="220" cy="110" r="3"  fill="#F8D840" opacity="0.80" />
          </>
        );
      }
      case "fruit": return (
        <>
          <Rect x="0" y="0" width="300" height="120" fill="#FFF0EC" opacity="0.90" />
          {/* Watermelon slice — top-right */}
          <Path d="M 300 5 L 248 25 Q 268 -4 300 5 Z" fill="#7DC840" opacity="0.82" />
          <Path d="M 300 5 L 250 26 Q 270 -2 300 5 Z" fill="#F8E8E0" opacity="0.88" />
          <Path d="M 300 5 L 252 27 Q 272  0 300 5 Z" fill="#E85858" opacity="0.82" />
          <Ellipse cx="268" cy="18" rx="1.8" ry="2.5" fill="#1A1A1A" opacity="0.50" />
          <Ellipse cx="275" cy="12" rx="1.5" ry="2.2" fill="#1A1A1A" opacity="0.48" />
          <Ellipse cx="260" cy="24" rx="1.5" ry="2.2" fill="#1A1A1A" opacity="0.45" />
          {/* Cherry pair — top-center */}
          <Path d="M 148 30 Q 144 16 136 10" stroke="#5A8828" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <Path d="M 148 30 Q 152 16 160 10" stroke="#5A8828" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <SvgCircle cx="136" cy="10" r="8" fill="#D02828" opacity="0.82" />
          <SvgCircle cx="160" cy="10" r="8" fill="#D02828" opacity="0.82" />
          <SvgCircle cx="134" cy=" 8" r="2.5" fill="#E85050" opacity="0.45" />
          <SvgCircle cx="158" cy=" 8" r="2.5" fill="#E85050" opacity="0.45" />
          {/* Banana — left area */}
          <Path d="M 28 38 Q 44 22 66 30 Q 68 42 58 50 Q 40 58 28 38 Z" fill="#F5D428" opacity="0.78" />
          <Path d="M 28 38 Q 40 42 58 50" stroke="#C8A020" strokeWidth="1" fill="none" opacity="0.55" />
          {/* Orange half — right mid */}
          <Path d="M 288 58 A 22 22 0 0 0 288 102 Z" fill="#F59030" opacity="0.80" />
          <SvgCircle cx="288" cy="80" r="12" fill="#F8C060" opacity="0.60" />
          {/* Blueberries — scattered */}
          <SvgCircle cx="20"  cy="65" r="6" fill="#6060C8" opacity="0.72" />
          <SvgCircle cx="12"  cy="75" r="5" fill="#6060C8" opacity="0.65" />
          <SvgCircle cx="30"  cy="72" r="5" fill="#6060C8" opacity="0.68" />
          <SvgCircle cx="200" cy="38" r="5" fill="#6060C8" opacity="0.58" />
          <SvgCircle cx="214" cy="32" r="4" fill="#6060C8" opacity="0.52" />
          {/* Pink wave — bottom */}
          <Path d="M 0 90 Q 75 78 150 90 Q 225 102 300 90 L 300 120 L 0 120 Z" fill="#F4A0B0" opacity="0.42" />
          {/* Pineapple — bottom-left */}
          <Ellipse cx="24" cy="110" rx="16" ry="20" fill="#F0C030" opacity="0.78" />
          {[[-8,98],[-2,94],[4,98],[10,94]].map(([dx,dy],i)=>(
            <Path key={i} d={`M 24 90 Q ${24+dx*0.5} ${dy-6} ${24+dx} ${dy-12}`}
              stroke="#5A8828" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.85" />
          ))}
          {/* Kiwi — bottom center */}
          <SvgCircle cx="158" cy="112" r="14" fill="#5A9030" opacity="0.78" />
          <SvgCircle cx="158" cy="112" r="11" fill="#C8E888" opacity="0.85" />
          <SvgCircle cx="158" cy="112" r="4"  fill="#F8F0B8" opacity="0.90" />
          {/* Strawberry — right area */}
          <Path d="M 240 82 Q 252 82 254 96 Q 254 108 240 114 Q 226 108 226 96 Q 226 82 240 82 Z" fill="#E84040" opacity="0.75" />
          <Ellipse cx="236" cy="82" rx="4" ry="3" fill="#5A8828" opacity="0.80" transform="rotate(-20 236 82)" />
          <Ellipse cx="244" cy="80" rx="4" ry="3" fill="#5A8828" opacity="0.80" transform="rotate(20 244 80)" />
        </>
      );
      case "cleangirl": return (
        <>
          <Rect x="0" y="0" width="300" height="120" fill="#fef3c7" opacity="0.45" />
          <Rect x="0"   y="30" width="300" height="1.5" fill="#d97706" opacity="0.2"  />
          <Rect x="0"   y="75" width="300" height="1"   fill="#b45309" opacity="0.16" />
          <Rect x="244" y="10" width="52"  height="36"  rx="6" fill="#fbbf24" opacity="0.22" />
          <Rect x="250" y="18" width="28"  height="4"   rx="2" fill="#b45309" opacity="0.5"  />
          <Rect x="250" y="26" width="18"  height="3"   rx="1.5" fill="#d97706" opacity="0.4" />
          <Path d="M268 68 L278 81 L268 94 L258 81 Z" fill="#fbbf24" opacity="0.38" />
          <SvgCircle cx="252" cy="50" r="3" fill="#fbbf24" opacity="0.75" />
          <SvgCircle cx="288" cy="40" r="2" fill="#fbbf24" opacity="0.6"  />
          <Rect x="295" y="0" width="2" height="120" fill="#b45309" opacity="0.15" />
        </>
      );
      case "ocean": return (
        <>
          <Rect x="0" y="0" width="300" height="120" fill="#C8D8EE" opacity="0.90" />
          {/* Sailboat — top-left */}
          <Path d="M 28 48 L 16 70 L 42 70 Z" fill="#F0F8FF" opacity="0.80" />
          <Path d="M 28 48 L 42 70 L 54 64 Z" fill="#D8EEF8" opacity="0.70" />
          <Path d="M 14 70 L 44 70" stroke="#A0B8C8" strokeWidth="1.5" strokeLinecap="round" opacity="0.72" />
          <Path d="M 28 48 L 28 70" stroke="#A0B8C8" strokeWidth="1.2" opacity="0.65" />
          {/* Tall coral — right side */}
          <Path d="M 288 80 Q 278 60 272 40 Q 276 30 282 40 Q 280 60 288 80" stroke="#48B0B8" strokeWidth="4.5" fill="none" strokeLinecap="round" opacity="0.80" />
          <Path d="M 282 44 Q 270 38 268 30 Q 274 25 278 36" stroke="#48B0B8" strokeWidth="3.5" fill="none" strokeLinecap="round" opacity="0.72" />
          <Path d="M 272 55 Q 285 45 291 36 Q 286 30 280 42" stroke="#48B0B8" strokeWidth="3.5" fill="none" strokeLinecap="round" opacity="0.68" />
          <Path d="M 268 70 Q 255 52 250 36 Q 255 26 261 38 Q 258 54 268 70" stroke="#8870C8" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.75" />
          <Path d="M 258 38 Q 245 34 244 26 Q 250 20 254 32" stroke="#8870C8" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.65" />
          {/* Starfish — left */}
          {(() => {const pts = Array.from({length:10},(_,i)=>{const a=(i*Math.PI/5)-Math.PI/2;const r2=i%2===0?16:7;return `${18+Math.cos(a)*r2} ${72+Math.sin(a)*r2}`;});return <Path d={`M ${pts.join(' L ')} Z`} fill="#E8A058" opacity="0.72" />;})()}
          {/* Water waves — bottom */}
          <Path d="M 0 84 Q 50 74 100 84 Q 150 94 200 84 Q 250 74 300 84 L 300 120 L 0 120 Z" fill="#A8C8E8" opacity="0.48" />
          <Path d="M 0 94 Q 50 84 100 94 Q 150 104 200 94 Q 250 84 300 94 L 300 120 L 0 120 Z" fill="#90B8D8" opacity="0.42" />
          {/* Coral bottom row */}
          <Path d="M 80 108 Q 72 90 68 76 Q 74 68 80 78 Q 76 92 84 108" stroke="#48B0B8" strokeWidth="3.5" fill="none" strokeLinecap="round" opacity="0.68" />
          <Path d="M 120 110 Q 112 94 108 80 Q 114 72 120 82 Q 116 96 124 110" stroke="#E880A8" strokeWidth="3.5" fill="none" strokeLinecap="round" opacity="0.65" />
          {/* Seashell — bottom center */}
          <Path d="M 155 118 Q 163 110 163 102 Q 163 94 155 92 Q 147 94 147 102 Q 147 110 155 118 Z" fill="none" stroke="#F0E4D0" strokeWidth="1.6" opacity="0.72" />
          <Path d="M 155 118 L 155 92" stroke="#F0E4D0" strokeWidth="1" fill="none" opacity="0.58" />
          {/* Bubbles */}
          <SvgCircle cx="10"  cy="58" r="4"  fill="none" stroke="#C0D8F0" strokeWidth="1.2" opacity="0.58" />
          <SvgCircle cx="20"  cy="46" r="5"  fill="none" stroke="#C0D8F0" strokeWidth="1.2" opacity="0.52" />
          <SvgCircle cx="200" cy="60" r="4"  fill="none" stroke="#C0D8F0" strokeWidth="1"   opacity="0.48" />
          <SvgCircle cx="210" cy="50" r="3"  fill="none" stroke="#C0D8F0" strokeWidth="1"   opacity="0.42" />
        </>
      );
      case "soft": return (
        <>
          <Rect x="0" y="0" width="300" height="120" fill="#060212" opacity="0.64" />
          {/* Nebula glows */}
          <Ellipse cx="100" cy="40"  rx="90" ry="32" fill="#3018A8" opacity="0.07" />
          <Ellipse cx="220" cy="85"  rx="80" ry="28" fill="#580890" opacity="0.06" />
          {/* Stars */}
          {[
            [14,4,1.4,0.80],[38,8,1.2,0.65],[70,3,1.7,0.90],[96,10,1.3,0.72],
            [124,5,1.5,0.85],[158,2,1.2,0.60],[186,9,1.5,0.78],[210,4,1.1,0.55],
            [234,7,1.8,0.88],[8,20,1.3,0.70],[50,22,1.6,0.82],[80,18,1.2,0.58],
            [110,28,1.5,0.75],[148,16,1.1,0.65],[172,25,1.4,0.80],[200,18,2.0,0.92],
            [20,40,1.3,0.62],[55,48,1.5,0.85],[90,38,1.1,0.58],[130,44,1.7,0.78],
            [6,60,1.9,0.90],[44,68,1.3,0.72],[82,62,1.5,0.82],[118,70,1.1,0.55],
            [10,85,1.4,0.75],[46,90,1.7,0.88],[84,82,1.2,0.65],[120,88,1.0,0.80],
            [162,60,1.8,0.55],[165,30,1.3,0.68],[200,50,1.0,0.52],
          ].map(([sx,sy,sr,op],i) => (
            <SvgCircle key={i} cx={sx} cy={sy} r={sr} fill="#FFFFFF" opacity={op} />
          ))}
          {/* Sparkle stars */}
          {[[80,8,6],[10,42,5]].map(([sx,sy,sz],i) => (
            <G key={i} opacity={[0.78,0.55][i]}>
              <Path d={`M ${sx} ${sy-sz} L ${sx} ${sy+sz} M ${sx-sz} ${sy} L ${sx+sz} ${sy}`}
                stroke="#FFFFFF" strokeWidth="0.8" strokeLinecap="round" />
              <SvgCircle cx={sx} cy={sy} r="1.2" fill="#FFFFFF" />
            </G>
          ))}
          {/* Large planet top-right, half off */}
          <SvgCircle cx="298" cy="-8" r="52"  fill="#181030" opacity="0.90" />
          <SvgCircle cx="298" cy="-8" r="50"  fill="#22184A" opacity="0.65" />
          <Path d="M 248 28 Q 272 14 302 30" stroke="#40308A" strokeWidth="8"  fill="none" opacity="0.30" />
          <Path d="M 240 36 Q 268 22 302 40" stroke="#30206A" strokeWidth="5"  fill="none" opacity="0.22" />
          {/* Saturn */}
          <SvgCircle cx="186" cy="24" r="13" fill="#221848" />
          <SvgCircle cx="186" cy="24" r="12" fill="#2E2058" />
          <Ellipse cx="186" cy="24" rx="30" ry="9"  fill="none" stroke="#5040B0" strokeWidth="2.2" opacity="0.68" />
          <Ellipse cx="186" cy="24" rx="24" ry="7"  fill="none" stroke="#7060C8" strokeWidth="1.4" opacity="0.50" />
          <Ellipse cx="180" cy="20" rx="5" ry="3" fill="#4A3878" opacity="0.45" />
          {/* Small planet */}
          <SvgCircle cx="50" cy="75" r="7" fill="#221838" opacity="0.62" />
          <SvgCircle cx="50" cy="75" r="6.5" fill="#2E2050" opacity="0.62" />
          {/* Shooting star */}
          <Path d="M 148 18 L 172 8" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.74" />
          <Path d="M 148 18 L 168 10" stroke="#C0A8FF" strokeWidth="3.5" strokeLinecap="round" opacity="0.26" />
          {/* Constellation */}
          {(() => {
            const cp: [number,number][] = [[90,6],[106,3],[122,8],[120,16],[106,18],[90,14]];
            return (
              <G opacity="0.40">
                {cp.map(([cx2,cy2],i)=>i<cp.length-1
                  ? <Path key={i} d={`M ${cx2} ${cy2} L ${cp[i+1][0]} ${cp[i+1][1]}`} stroke="#A090D0" strokeWidth="0.7" strokeLinecap="round" />
                  : null
                )}
                <Path d={`M ${cp[cp.length-1][0]} ${cp[cp.length-1][1]} L ${cp[0][0]} ${cp[0][1]}`} stroke="#A090D0" strokeWidth="0.7" strokeLinecap="round" />
                {cp.map(([cx2,cy2],i)=><SvgCircle key={i} cx={cx2} cy={cy2} r="1.8" fill="#D0C8FF" />)}
              </G>
            );
          })()}
          {/* Astronaut — left area */}
          <G transform="translate(24, 72)" opacity="0.72">
            <Path d="M -6 14 Q -8 20 -7 24"  stroke="#221848" strokeWidth="5.5" fill="none" strokeLinecap="round" />
            <Path d="M  6 14 Q  8 20  7 24"  stroke="#221848" strokeWidth="5.5" fill="none" strokeLinecap="round" />
            <Path d="M -9 -2 Q -16 2 -17 8"  stroke="#221848" strokeWidth="5.5" fill="none" strokeLinecap="round" />
            <Path d="M  9 -2 Q  16 2  17 8"  stroke="#221848" strokeWidth="5.5" fill="none" strokeLinecap="round" />
            <Ellipse cx="0" cy="5" rx="9.5" ry="11" fill="#1E1040" />
            <Ellipse cx="0" cy="-12" rx="10" ry="11" fill="#1E1040" />
            <Ellipse cx="0" cy="-12" rx="7" ry="7" fill="#7060D0" opacity="0.40" />
            <Ellipse cx="0" cy="-12" rx="10" ry="11" fill="none" stroke="#5040B0" strokeWidth="1.4" opacity="0.70" />
            <Path d="M -6 -16 Q 0 -19 6 -16" stroke="#C0A8FF" strokeWidth="0.8" fill="none" opacity="0.65" />
            <Path d="M -22 8 Q -38 -4 -42 -16" stroke="#6050A8" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.55" />
          </G>
          {/* Cosmic dust bottom */}
          <Path d="M 0 120 Q 80 112 160 120 Q 230 126 300 114 L 300 120 L 0 120 Z"
            fill="#221848" opacity="0.32" />
        </>
      );
      case "minimal": return (
        <>
          <Rect x="228" y="0"  width="72"  height="120" fill="#27272a" opacity="0.45" />
          <Rect x="228" y="26" width="68"  height="1"   fill="#e4e4e7" opacity="0.28" />
          <Rect x="236" y="40" width="54"  height="0.8" fill="#71717a" opacity="0.45" />
          <Rect x="228" y="56" width="68"  height="1"   fill="#e4e4e7" opacity="0.28" />
          <Rect x="240" y="70" width="40"  height="0.8" fill="#71717a" opacity="0.42" />
          <Rect x="228" y="86" width="68"  height="1"   fill="#e4e4e7" opacity="0.28" />
          <SvgCircle cx="268" cy="60" r="18" fill="none" stroke="#e4e4e7" strokeWidth="1.2" opacity="0.22" />
          <SvgCircle cx="268" cy="60" r="3"  fill="#e4e4e7" opacity="0.45" />
        </>
      );
      case "autumn": {
        const ml = (cx: number, cy: number, r: number, angleDeg: number) => {
          const rad = (angleDeg * Math.PI) / 180;
          const co = Math.cos(rad), si = Math.sin(rad);
          const rot = (x: number, y: number) => `${cx+(x*co-y*si)*r} ${cy+(x*si+y*co)*r}`;
          const pts = [
            [0,-1],[0.12,-0.68],[0.30,-0.78],[0.22,-0.52],
            [0.62,-0.22],[0.44,0.05],[0.58,0.28],[0.28,0.22],
            [0.12,0.62],[0,0.42],[-0.12,0.62],[-0.28,0.22],
            [-0.58,0.28],[-0.44,0.05],[-0.62,-0.22],[-0.22,-0.52],
            [-0.30,-0.78],[-0.12,-0.68],
          ].map(([x,y]) => rot(x,y));
          return `M ${pts.join(' L ')} Z`;
        };
        return (
          <>
            <Rect x="0" y="0" width="300" height="120" fill="#F4D8A0" opacity="0.42" />

            {/* Harvest moon — upper-right */}
            <SvgCircle cx="248" cy="32" r="46" fill="#FAE8A0" opacity="0.18" />
            <SvgCircle cx="248" cy="32" r="32" fill="#FAE8A0" opacity="0.22" />
            <SvgCircle cx="248" cy="32" r="22" fill="#F5D880" opacity="0.88" />
            <Ellipse cx="240" cy="26" rx="6" ry="4" fill="#E8C060" opacity="0.30" />
            {/* Wispy cloud */}
            <Path d="M 210 30 Q 226 24 238 32 Q 252 38 268 28"
              stroke="#E8E0C0" strokeWidth="7" fill="none" opacity="0.18" strokeLinecap="round" />

            {/* Gnarled tree — right side */}
            <G opacity="0.80">
              <Path d="M 305 120 Q 295 90 290 60 Q 292 38 284 12"
                stroke="#2E1206" strokeWidth="11" fill="none" strokeLinecap="round" />
              <Path d="M 290 60 Q 270 50 256 38"
                stroke="#2E1206" strokeWidth="6" fill="none" strokeLinecap="round" />
              <Path d="M 291 50 Q 298 36 304 22"
                stroke="#2E1206" strokeWidth="5" fill="none" strokeLinecap="round" />
              <Path d="M 284 12 Q 274 4 268 -2"
                stroke="#2E1206" strokeWidth="3" fill="none" strokeLinecap="round" />
              <Path d="M 284 12 Q 292 2 296 -2"
                stroke="#2E1206" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <Path d="M 290 80 Q 274 74 262 68"
                stroke="#2E1206" strokeWidth="4" fill="none" strokeLinecap="round" />
            </G>

            {/* Maple leaves */}
            <Path d={ml( 20, 10, 11, 20)} fill="#C83818" opacity="0.70" />
            <Path d={ml( 72,  6,  9,-35)} fill="#D86018" opacity="0.62" />
            <Path d={ml(128, 14, 10, 55)} fill="#D8A010" opacity="0.58" />
            <Path d={ml( 38, 38, 12, 42)} fill="#D86018" opacity="0.65" />
            <Path d={ml(110, 32,  9,-15)} fill="#D8A010" opacity="0.55" />
            <Path d={ml( 14, 62,  9, 80)} fill="#8A2808" opacity="0.52" />
            <Path d={ml( 70, 56,  8,-48)} fill="#C83818" opacity="0.60" />
            <Path d={ml(145, 58, 10, 28)} fill="#D86018" opacity="0.55" />
            <Path d={ml( 50, 80,  9, 62)} fill="#D8A010" opacity="0.52" />
            <Path d={ml(115, 86, 11,-30)} fill="#C83818" opacity="0.62" />
            <Path d={ml(175, 20,  8, 18)} fill="#8A2808" opacity="0.48" />
            <Path d={ml( 92, 44,  7,-65)} fill="#D8A010" opacity="0.50" />

            {/* Flying crows */}
            {([[58,22],[84,16],[112,24]] as [number,number][]).map(([cx2,cy2],i) => (
              <G key={i} opacity={[0.68,0.58,0.50][i]}>
                <Ellipse cx={cx2} cy={cy2} rx="2.5" ry="1.5" fill="#1A0604" />
                <Path d={`M ${cx2} ${cy2} Q ${cx2+7} ${cy2-5} ${cx2+12} ${cy2}`}   stroke="#1A0604" strokeWidth="1.6" fill="none" strokeLinecap="round" />
                <Path d={`M ${cx2} ${cy2} Q ${cx2-7} ${cy2-5} ${cx2-12} ${cy2}`}   stroke="#1A0604" strokeWidth="1.6" fill="none" strokeLinecap="round" />
              </G>
            ))}

            {/* Leaf-pile ground */}
            <Path d="M 0 100 Q 80 92 160 100 Q 220 106 280 100 L 300 120 L 0 120 Z"
              fill="#C87840" opacity="0.30" />
            {[[16,108],[38,106],[60,110],[84,107]].map(([lx,ly],i)=>(
              <Path key={i} d={ml(lx, ly, 7+i, i*25-30)} fill={["#C83818","#D86018","#D8A010","#8A2808"][i]} opacity={0.55+i*0.04} />
            ))}

            {/* Campfire — bottom-left */}
            <G transform="translate(194, 112)" opacity="0.82">
              <Path d="M -10 4 Q 0 1 10 4"  stroke="#5A2A10" strokeWidth="5" fill="none" strokeLinecap="round" />
              <Path d="M 0 4 Q -4 -4 -2 -12 Q 0 -16 2 -12 Q 4 -4 0 4 Z" fill="#E05818" opacity="0.92" />
              <Path d="M 0 4 Q -2 -2 0 -8 Q 2 -2 0 4 Z" fill="#F8D040" />
            </G>

            {/* Hedgehog — bottom-right */}
            <G transform="translate(233, 112)" opacity="0.75">
              <Ellipse cx="0" cy="0" rx="14" ry="9" fill="#8A5028" />
              {[[-8,-8,-40],[-4,-9,-60],[0,-9,-90],[4,-9,-120],[8,-8,-140],[-11,-3,-20],[11,-3,-160]].map(([sx,sy,sa],i)=>(
                <Path key={i} d={`M ${sx} ${sy} L ${sx+Math.cos((sa*Math.PI)/180)*5} ${sy+Math.sin((sa*Math.PI)/180)*5}`}
                  stroke="#A07840" strokeWidth="1.2" strokeLinecap="round" opacity="0.78" />
              ))}
              <Ellipse cx="10" cy="2" rx="6" ry="5.5" fill="#6A3518" />
              <Ellipse cx="14" cy="3.5" rx="2" ry="1.5" fill="#2E1206" />
              <SvgCircle cx="11" cy="0" r="1.5" fill="#2E1206" />
            </G>
          </>
        );
      }
      case "summer": return (() => {
        const hibMini = (cx: number, cy: number, r: number) => {
          return [0,72,144,216,288].map((a,i) => {
            const rd = (a * Math.PI) / 180;
            return <Ellipse key={i}
              cx={cx+Math.cos(rd)*r*0.55} cy={cy+Math.sin(rd)*r*0.55}
              rx={r*0.42} ry={r*0.65} fill="#E84068" opacity="0.80"
              transform={`rotate(${a+90} ${cx+Math.cos(rd)*r*0.55} ${cy+Math.sin(rd)*r*0.55})`} />;
          });
        };
        return (
          <>
            <Rect x="0" y="0" width="300" height="120" fill="#FFEEE8" opacity="0.45" />

            {/* Rainbow arc */}
            {["#E84040","#F08030","#F8D040","#50C040","#4080E8","#9040C8"].map((col, i) => (
              <Path key={i}
                d={`M 8 56 Q 150 ${-6+i*2} 294 56`}
                stroke={col} strokeWidth="5" fill="none" opacity={0.09+i*0.01} strokeLinecap="round" />
            ))}

            {/* Sun with sunglasses — upper-left */}
            <SvgCircle cx="42" cy="24" r="30" fill="#FAE880" opacity="0.26" />
            <SvgCircle cx="42" cy="24" r="18" fill="#F8C820" opacity="0.82" />
            <Path d="M 30 21 Q 36 17 42 21 Q 48 17 54 21 Q 50 26 42 26 Q 34 26 30 21 Z"
              fill="#1A1A2A" opacity="0.80" />
            <Path d="M 30 21 L 24 19" stroke="#1A1A2A" strokeWidth="1.5" opacity="0.75" />

            {/* Palm fan — top-right */}
            <G opacity="0.52">
              {[[-22,-38],[-8,-44],[0,-42],[8,-44],[22,-38],[32,-28]].map(([dx,dy],i)=>(
                <Path key={i} d={`M 305 4 Q ${305+dx*0.4} ${4+dy*0.55} ${305+dx} ${4+dy}`}
                  stroke="#4A9028" strokeWidth={3.5-Math.abs(i-2.5)*0.6} fill="none" strokeLinecap="round" />
              ))}
            </G>

            {/* Ice cream cone — partial right edge */}
            <G transform="translate(285, 38)" opacity="0.82">
              <Path d="M -10 0 L 0 26 L 10 0 Z" fill="#F0D080" />
              <SvgCircle cx="0" cy="-2"  r="10" fill="#F8E080" />
              <SvgCircle cx="0" cy="-16" r="9"  fill="#F8A0B8" />
              <SvgCircle cx="0" cy="-28" r="8"  fill="#90C8F0" />
              <SvgCircle cx="0" cy="-35" r="3.5" fill="#E83838" />
            </G>

            {/* Hibiscus cluster */}
            {hibMini(216, 18, 12)}
            <SvgCircle cx="216" cy="18" r="3" fill="#F8E040" />
            {hibMini(238, 32, 9)}
            <SvgCircle cx="238" cy="32" r="2.2" fill="#F8E040" />
            {hibMini(200, 30, 8)}
            <SvgCircle cx="200" cy="30" r="1.8" fill="#F8E040" />

            {/* Watermelon popsicle — left */}
            <G transform="translate(14, 46)" opacity="0.70">
              <Rect x="-9" y="-20" width="18" height="22" rx="6" fill="#E85858" />
              <Rect x="-9" y="-4"  width="18" height="6"  rx="0" fill="#7DC840" />
              <Ellipse cx="-2" cy="-12" rx="1.2" ry="1.8" fill="#1A1A1A" opacity="0.50" />
              <Ellipse cx=" 3" cy=" -9" rx="1.2" ry="1.8" fill="#1A1A1A" opacity="0.46" />
              <Rect x="-2" y="2" width="4" height="12" rx="2" fill="#F0D088" />
            </G>

            {/* Tall tropical leaves — left side */}
            <G opacity="0.52">
              <Path d="M 8 72 Q -6 56 6 38"  stroke="#4A9028" strokeWidth="8"  fill="none" strokeLinecap="round" />
              <Path d="M 14 72 Q 28 56 18 38" stroke="#4A9028" strokeWidth="7"  fill="none" strokeLinecap="round" />
            </G>

            {/* Flamingo — right side */}
            <G transform="translate(262, 62)" opacity="0.78">
              <Path d="M 0 44 L -3 80 L -3 87"  stroke="#F090A8" strokeWidth="3.5" fill="none" strokeLinecap="round" />
              <Path d="M -3 87 L -9 90" stroke="#F090A8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              <Ellipse cx="0" cy="26" rx="16" ry="22" fill="#F090A8" />
              <Ellipse cx="0" cy="26" rx="14" ry="20" fill="#F8C0D0" opacity="0.35" />
              <Path d="M 0 6 Q 5 -8 4 -22 Q 3 -34 9 -42" stroke="#F090A8" strokeWidth="8" fill="none" strokeLinecap="round" />
              <SvgCircle cx="11" cy="-46" r="8" fill="#F090A8" />
              <SvgCircle cx="14" cy="-49" r="2" fill="#1A1A28" />
              <Path d="M 17 -43 Q 24 -41 22 -40 Q 16 -40 15 -42 Z" fill="#E08040" />
            </G>

            {/* Waves */}
            <Path d="M 0 90 Q 75 76 150 90 Q 225 104 300 90 L 300 120 L 0 120 Z"
              fill="#A8D8F0" opacity="0.52" />
            <Path d="M 0 100 Q 90 90 180 100 Q 240 108 300 100 L 300 120 L 0 120 Z"
              fill="#88C8E8" opacity="0.38" />

            {/* Sand */}
            <Path d="M 0 110 Q 100 104 200 110 Q 255 114 300 110 L 300 120 L 0 120 Z"
              fill="#F0D890" opacity="0.55" />

            {/* Sandcastle */}
            <G transform="translate(82, 112)" opacity="0.68">
              <Rect x="-7" y="-18" width="14" height="18" rx="1" fill="#F0D890" />
              <Path d="M -9 -18 L 0 -26 L 9 -18 Z" fill="#F0D890" />
              <SvgCircle cx="0" cy="-26" r="2" fill="#E84040" />
              <Rect x="-18" y="-12" width="10" height="12" rx="1" fill="#F0D890" opacity="0.94" />
              <Path d="M -19 -12 L -13 -18 L -7 -12 Z" fill="#F0D890" />
              <Rect x=" 8" y="-12" width="10" height="12" rx="1" fill="#F0D890" opacity="0.94" />
              <Path d="M  7 -12 L  13 -18 L  19 -12 Z" fill="#F0D890" />
            </G>

            {/* Sea turtle in wave */}
            <G transform="translate(120, 100)" opacity="0.62">
              <Ellipse cx="0" cy="0" rx="11" ry="8" fill="#48A888" />
              <Ellipse cx="0" cy="0" rx="7" ry="5" fill="#3A9870" opacity="0.65" />
              <Path d="M -10 -3 Q -15 -6 -16 -2" stroke="#48A888" strokeWidth="4" fill="none" strokeLinecap="round" />
              <Path d="M  10 -3 Q  15 -6  16 -2" stroke="#48A888" strokeWidth="4" fill="none" strokeLinecap="round" />
              <Path d="M -10  3 Q -15  5 -16  2" stroke="#48A888" strokeWidth="3" fill="none" strokeLinecap="round" />
              <Path d="M  10  3 Q  15  5  16  2" stroke="#48A888" strokeWidth="3" fill="none" strokeLinecap="round" />
              <Ellipse cx="12" cy="0" rx="4.5" ry="4" fill="#48A888" />
            </G>
          </>
        );
      })();
      case "candy": return (
        <>
          <Rect x="0" y="0" width="300" height="120" fill="#fce7f3" opacity="0.45" />
          <SvgCircle cx="258" cy="12" r="18" fill="#ec4899" opacity="0.42" />
          <SvgCircle cx="280" cy="34" r="13" fill="#f0abfc" opacity="0.50" />
          <SvgCircle cx="262" cy="50" r="15" fill="#ec4899" opacity="0.38" />
          <SvgCircle cx="282" cy="68" r="12" fill="#f9a8d4" opacity="0.50" />
          <SvgCircle cx="256" cy="84" r="17" fill="#f0abfc" opacity="0.42" />
          <SvgCircle cx="278" cy="104" r="14" fill="#ec4899" opacity="0.46" />
          <SvgCircle cx="8"  cy="18" r="6"  fill="#f9a8d4" opacity="0.40" />
          <SvgCircle cx="10" cy="100" r="7" fill="#ec4899" opacity="0.34" />
          <SvgCircle cx="142" cy="6" r="5" fill="#f472b6" opacity="0.38" />
        </>
      );
      case "sunset": return (
        <>
          <Rect x="0" y="0"  width="300" height="30" fill="#fed7aa" opacity="0.50" />
          <Rect x="0" y="20" width="300" height="40" fill="#fb923c" opacity="0.28" />
          <Rect x="0" y="52" width="300" height="40" fill="#ea580c" opacity="0.22" />
          <Rect x="0" y="85" width="300" height="35" fill="#9a3412" opacity="0.18" />
          <SvgCircle cx="240" cy="84" r="22" fill="#fbbf24" opacity="0.50" />
          <SvgCircle cx="240" cy="84" r="14" fill="#f59e0b" opacity="0.60" />
          <Rect x="0" y="84" width="300" height="36" fill={bg} opacity="0.30" />
          <Rect x="0" y="81" width="300" height="3" fill="#fde68a" opacity="0.40" />
          <Ellipse cx="80"  cy="16" rx="28" ry="10" fill="#fef3c7" opacity="0.50" />
          <Ellipse cx="100" cy="10" rx="20" ry="8"  fill="white"   opacity="0.45" />
        </>
      );
      case "christmas": return (
        <>
          <Rect x="0" y="0" width="300" height="120" fill="#DCE8F4" opacity="0.90" />
          {/* Snowflakes */}
          {([[40,16,9],[130,24,12],[210,10,8],[264,52,10],[18,72,8],[170,68,7],[240,90,8]]).map(([sx,sy,sr],i) => (
            <G key={i} opacity={[0.58,0.55,0.48,0.50,0.42,0.38,0.45][i]}>
              {[0,30,60].map((a,j) => {
                const r2=(a*Math.PI)/180;
                return <Path key={j} d={`M${sx-Math.cos(r2)*sr} ${sy-Math.sin(r2)*sr} L${sx+Math.cos(r2)*sr} ${sy+Math.sin(r2)*sr}`}
                  stroke="#F0F8FF" strokeWidth="1.2" strokeLinecap="round" />;
              })}
            </G>
          ))}
          {/* Pine trees — left side */}
          <Path d="M 26 70 L 12 85 L 40 85 Z" fill="#4878A0" opacity="0.72" />
          <Path d="M 26 58 L 8  78 L 44 78 Z" fill="#4878A0" opacity="0.70" />
          <Path d="M 26 50 L 16 64 L 36 64 Z" fill="#4878A0" opacity="0.68" />
          <Path d="M 26 50 L 20 56 L 32 56 Z" fill="#F0F8FF" opacity="0.72" />
          <Rect x="23" y="85" width="6" height="10" rx="1.5" fill="#6B4A2A" opacity="0.72" />
          <Path d="M 58 72 L 48 84 L 68 84 Z" fill="#4878A0" opacity="0.60" />
          <Path d="M 58 62 L 44 78 L 72 78 Z" fill="#4878A0" opacity="0.58" />
          <Path d="M 58 62 L 50 68 L 66 68 Z" fill="#F0F8FF" opacity="0.65" />
          <Rect x="55" y="84" width="6" height="8" rx="1.5" fill="#6B4A2A" opacity="0.65" />
          {/* Cocoa mug — right side */}
          <Path d="M 254 56 L 255 88 L 286 88 L 287 56 Q 270 61 254 56 Z" fill="#D4E8F4" opacity="0.85" />
          <Path d="M 254 56 L 255 88 L 286 88 L 287 56 Q 270 61 254 56 Z" stroke="#90B8D0" strokeWidth="1" fill="none" opacity="0.65" />
          <Path d="M 266 50 Q 270 44 273 38 Q 276 44 278 50" fill="#F0F8FF" opacity="0.88" />
          <Path d="M 287 64 Q 296 64 296 72 Q 296 80 287 80" stroke="#90B8D0" strokeWidth="3.5" fill="none" strokeLinecap="round" opacity="0.72" />
          {[0,30,60].map((a,i) => {const rd=(a*Math.PI)/180;return <Path key={i} d={`M270 72 L${270+Math.cos(rd)*8} ${72+Math.sin(rd)*8} M270 72 L${270-Math.cos(rd)*8} ${72-Math.sin(rd)*8}`} stroke="#90B8D0" strokeWidth="0.9" fill="none" opacity="0.58" />;})}
          {/* Snow hills */}
          <Path d="M 0 96 Q 50 85 100 96 Q 150 107 200 96 Q 250 85 300 96 L 300 120 L 0 120 Z" fill="#F0F8FF" opacity="0.78" />
          {/* Penguin — bottom-left */}
          <Ellipse cx="106" cy="108" rx="12" ry="14" fill="#2A3A4A" opacity="0.82" />
          <Ellipse cx="106" cy="112" rx="7"  ry="9"  fill="#F0F8FF" opacity="0.90" />
          <SvgCircle cx="102" cy="103" r="2.5" fill="#F0F8FF" opacity="0.88" />
          <SvgCircle cx="110" cy="103" r="2.5" fill="#F0F8FF" opacity="0.88" />
          <SvgCircle cx="102" cy="103" r="1.5" fill="#2A3A4A" opacity="0.80" />
          <SvgCircle cx="110" cy="103" r="1.5" fill="#2A3A4A" opacity="0.80" />
          <Path d="M 103 107 Q 106 110 109 107 Q 106 106 103 107 Z" fill="#F8A840" opacity="0.85" />
          <Rect x="97" y="96" width="18" height="7" rx="2" fill="#4888C0" opacity="0.80" />
          <SvgCircle cx="106" cy="94" r="3.5" fill="#F0F8FF" opacity="0.88" />
          {/* Berry branch — bottom */}
          <Path d="M 175 120 Q 178 104 185 94" stroke="#4878A0" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.62" />
          <SvgCircle cx="185" cy="94" r="4" fill="#D85858" opacity="0.80" />
          <SvgCircle cx="180" cy="90" r="3" fill="#D85858" opacity="0.72" />
          <SvgCircle cx="190" cy="90" r="3" fill="#D85858" opacity="0.70" />
        </>
      );
      default: return (
        <>
          <Rect x="0" y="0" width="300" height="120" fill="#dcfce7" opacity="0.35" />
          <Ellipse cx="270" cy="10" rx="24" ry="10" fill="#4ade80" opacity="0.32" transform="rotate(-15 270 10)" />
          <Ellipse cx="8" cy="10" rx="20" ry="8" fill="#86efac" opacity="0.30" transform="rotate(20 8 10)" />
        </>
      );
    }
  };

  const ringFill = cfg.ic;
  const ringTrack = cfg.ic + "28";

  return (
    <Svg width="100%" height="100%" viewBox={`0 0 ${vW} ${vH}`} preserveAspectRatio="xMidYMid slice">
      {/* Base background */}
      <Rect x="0" y="0" width={vW} height={vH} fill={bg} />

      {/* Theme-specific background art */}
      <BgDecoration />

      {/* ── HEADER BAR ──────────────────────────────── */}
      <Rect x="0" y="0" width={vW} height={headerH} fill={cfg.h} opacity="0.92" />
      {/* Avatar dot */}
      <SvgCircle cx="12" cy="9" r="5.5" fill={ringFill} opacity="0.25" />
      <SvgCircle cx="12" cy="9" r="3.5" fill={ringFill} opacity="0.55" />
      {/* Greeting text lines */}
      <Rect x="22" y="5"  width="58" height="4"   rx="2"   fill={cfg.tx} opacity="0.55" />
      <Rect x="22" y="11" width="42" height="2.5" rx="1.2" fill={cfg.tx} opacity="0.30" />
      {/* Bell icon */}
      <SvgCircle cx="288" cy="9" r="5.5" fill={cfg.ni} opacity="0.15" />
      <SvgCircle cx="288" cy="9" r="3"   fill={cfg.ni} opacity="0.55" />

      {/* ── PROGRESS RING ────────────────────────────── */}
      <SvgCircle cx={ringCx} cy={ringCy} r={ringR}
        stroke={ringTrack} strokeWidth="5" fill="none" />
      <SvgCircle cx={ringCx} cy={ringCy} r={ringR}
        stroke={ringFill}
        strokeWidth="5"
        fill="none"
        strokeDasharray={`${circ * 0.6} ${circ}`}
        strokeLinecap="round"
        rotation="-90"
        origin={`${ringCx}, ${ringCy}`}
      />
      {/* Center text */}
      <Rect x={ringCx - 10} y={ringCy - 4}  width="20" height="5"   rx="2.5" fill={ringFill} opacity="0.7" />
      <Rect x={ringCx - 7}  y={ringCy + 4}  width="14" height="3"   rx="1.5" fill={cfg.tx}   opacity="0.30" />

      {/* ── "YOUR TASKS" label ───────────────────────── */}
      <Rect x={cardZoneX} y={labelY + 2} width="52" height="3" rx="1.5" fill={cfg.lc} opacity="0.65" />

      {/* ── TASK CARDS ROW 1 ─────────────────────────── */}
      {/* Card 1 */}
      <Rect x={card1X} y={cardRow1Y} width={cw} height={cardH} rx={cr} fill={cfg.c1} />
      <SvgCircle cx={card1X + 12} cy={cardRow1Y + 11} r="5" fill={cfg.ic} opacity="0.60" />
      <Rect x={card1X + 8}  y={cardRow1Y + 21} width={cw - 16} height="4"   rx="2"   fill={cfg.tx} opacity="0.45" />
      <Rect x={card1X + 8}  y={cardRow1Y + 27} width={cw - 24} height="3"   rx="1.5" fill={cfg.tx} opacity="0.25" />

      {/* Card 2 */}
      <Rect x={card2X} y={cardRow1Y} width={cw} height={cardH} rx={cr} fill={cfg.c2} />
      <SvgCircle cx={card2X + 12} cy={cardRow1Y + 11} r="5" fill={cfg.ic} opacity="0.48" />
      <Rect x={card2X + 8}  y={cardRow1Y + 21} width={cw - 16} height="4"   rx="2"   fill={cfg.tx} opacity="0.45" />
      <Rect x={card2X + 8}  y={cardRow1Y + 27} width={cw - 28} height="3"   rx="1.5" fill={cfg.tx} opacity="0.25" />

      {/* ── TASK CARDS ROW 2 (partially visible) ─────── */}
      {/* Card 3 */}
      <Rect x={card1X} y={cardRow2Y} width={cw} height={cardH} rx={cr} fill={cfg.c3} />
      <SvgCircle cx={card1X + 12} cy={cardRow2Y + 11} r="5" fill={cfg.ic} opacity="0.50" />
      <Rect x={card1X + 8} y={cardRow2Y + 21} width={cw - 16} height="4" rx="2" fill={cfg.tx} opacity="0.35" />

      {/* Card 4 */}
      <Rect x={card2X} y={cardRow2Y} width={cw} height={cardH} rx={cr} fill={cfg.c4} />
      <SvgCircle cx={card2X + 12} cy={cardRow2Y + 11} r="5" fill={cfg.ic} opacity="0.42" />
      <Rect x={card2X + 8} y={cardRow2Y + 21} width={cw - 16} height="4" rx="2" fill={cfg.tx} opacity="0.35" />

      {/* ── BOTTOM NAV ───────────────────────────────── */}
      <Rect x="0" y={navY} width={vW} height={navH} fill={cfg.nb} opacity="0.95" />
      <Rect x="0" y={navY} width={vW} height="0.5" fill={cfg.ni} opacity="0.18" />
      {/* Active tab indicator */}
      <Rect x="20" y={navY} width="36" height="2" rx="1" fill={cfg.ni} opacity="0.65" />
      {/* Nav icon dots */}
      <SvgCircle cx="38"  cy={navY + 8} r="4" fill={cfg.ni} opacity="0.80" />
      <SvgCircle cx="113" cy={navY + 8} r="4" fill={cfg.ni} opacity="0.28" />
      <SvgCircle cx="188" cy={navY + 8} r="4" fill={cfg.ni} opacity="0.28" />
      <SvgCircle cx="263" cy={navY + 8} r="4" fill={cfg.ni} opacity="0.28" />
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
              {ALL_THEMES.map((th) => {
                const isActive = themeName === th.id;
                const isUnlocked = unlockedThemes.includes(th.id as any);
                return (
                  <TouchableOpacity
                    key={th.id}
                    style={{
                      paddingHorizontal: 12,
                      paddingVertical: 7,
                      borderRadius: 20,
                      backgroundColor: isUnlocked
                        ? (isActive ? th.preview[0] + "25" : th.preview[2])
                        : colors.muted + "80",
                      borderWidth: 1.5,
                      borderColor: isActive ? th.preview[0] : isUnlocked ? "transparent" : colors.border,
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 5,
                      opacity: isUnlocked ? 1 : 0.6,
                    }}
                    onPress={() => {
                      if (!isUnlocked) return;
                      Haptics.selectionAsync();
                      setTheme(th.id);
                    }}
                    activeOpacity={isUnlocked ? 0.7 : 1}
                  >
                    <Text style={{ fontSize: 13 }}>{isUnlocked ? th.emoji : "🔒"}</Text>
                    <Text style={{ fontSize: 12, fontWeight: "700", color: isUnlocked ? th.preview[0] : colors.mutedForeground }}>
                      {th.name}
                    </Text>
                    {isActive && isUnlocked && <Feather name="check" size={11} color={th.preview[0]} />}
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
            const isUnlocked = unlockedThemes.includes(themeInfo.id as any);

            return (
              <TouchableOpacity
                key={themeInfo.id}
                style={[
                  styles.themeCard,
                  {
                    backgroundColor: isUnlocked
                      ? (isActive ? themeInfo.preview[2] + "cc" : colors.card)
                      : colors.muted + "60",
                    borderColor: isActive ? themeInfo.preview[0] : isUnlocked ? colors.border : colors.border + "80",
                    shadowColor: isActive ? themeInfo.preview[0] : "transparent",
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: isActive ? 0.2 : 0,
                    shadowRadius: 8,
                    elevation: isActive ? 4 : 1,
                    opacity: isUnlocked ? 1 : 0.65,
                  },
                ]}
                onPress={() => {
                  if (!isUnlocked) return;
                  Haptics.selectionAsync();
                  setTheme(themeInfo.id);
                }}
                activeOpacity={isUnlocked ? 0.7 : 1}
              >
                <View style={styles.themeTop}>
                  <Text style={styles.themeEmoji}>{isUnlocked ? themeInfo.emoji : "🔒"}</Text>
                  <View style={[styles.themeBadge, {
                    backgroundColor: isActive
                      ? themeInfo.preview[0] + "25"
                      : isUnlocked ? colors.success + "20" : colors.muted,
                  }]}>
                    <Text style={[styles.themeBadgeText, {
                      color: isActive
                        ? themeInfo.preview[0]
                        : isUnlocked ? colors.success : colors.mutedForeground,
                    }]}>
                      {isActive ? t.active : isUnlocked ? t.free : t.locked}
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
                <Text style={styles.themeDesc}>
                  {isUnlocked ? themeInfo.description : "Earn as a reward to unlock"}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}
