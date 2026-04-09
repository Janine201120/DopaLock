import React from "react";
import { Dimensions, StyleSheet, View } from "react-native";
import Svg, { Circle, Ellipse, G, Path, Rect } from "react-native-svg";

import { useTheme } from "@/context/ThemeContext";

const { width, height } = Dimensions.get("window");

function Flower({
  cx, cy, r, petalW, petalH, petalColor, centerColor, petals = 5,
}: {
  cx: number; cy: number; r: number; petalW: number; petalH: number;
  petalColor: string; centerColor: string; petals?: number;
}) {
  const angles = Array.from({ length: petals }, (_, i) => (360 / petals) * i);
  return (
    <G transform={`translate(${cx}, ${cy})`}>
      {angles.map((angle) => (
        <Ellipse
          key={angle}
          cx={0}
          cy={-r}
          rx={petalW}
          ry={petalH}
          fill={petalColor}
          transform={`rotate(${angle})`}
        />
      ))}
      <Circle cx={0} cy={0} r={petalW * 0.9} fill={centerColor} />
    </G>
  );
}

function FloralBackground() {
  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: "none" }]}>
      <Svg width={width} height={height} style={StyleSheet.absoluteFill}>
        {/* Top-right branch with real flowers */}
        <G transform={`translate(${width - 20}, 0)`} opacity="0.22">
          <Path d="M 60 0 Q 30 40 10 80 Q -10 120 15 150" stroke="#9b8ec4" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <Path d="M 0 60 Q -15 48 -10 35" stroke="#9b8ec4" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <Path d="M 10 92 Q -5 80 0 66" stroke="#9b8ec4" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <Flower cx={25} cy={52} r={8} petalW={4} petalH={9} petalColor="#c4b0e0" centerColor="#9b8ec4" />
          <Flower cx={12} cy={76} r={6} petalW={3} petalH={7} petalColor="#d4c5f0" centerColor="#9b8ec4" petals={6} />
          <Flower cx={20} cy={108} r={7} petalW={3.5} petalH={8} petalColor="#c4b0e0" centerColor="#9b8ec4" />
          <Flower cx={-10} cy={35} r={5} petalW={2.5} petalH={6} petalColor="#c4e8d4" centerColor="#7ab89c" petals={6} />
          <Flower cx={0} cy={66} r={4} petalW={2} petalH={5} petalColor="#c4e8d4" centerColor="#7ab89c" />
        </G>

        {/* Bottom-left branch */}
        <G transform={`translate(0, ${height - 80})`} opacity="0.18">
          <Path d="M -10 80 Q 20 40 40 10 Q 60 -20 50 -50" stroke="#9b8ec4" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <Path d="M 36 16 Q 52 6 60 -8" stroke="#9b8ec4" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <Flower cx={32} cy={20} r={7} petalW={3.5} petalH={8} petalColor="#c4b0e0" centerColor="#9b8ec4" />
          <Flower cx={22} cy={44} r={6} petalW={3} petalH={7} petalColor="#d4c5f0" centerColor="#9b8ec4" petals={6} />
          <Flower cx={60} cy={-8} r={5} petalW={2.5} petalH={6} petalColor="#c4e8d4" centerColor="#7ab89c" petals={6} />
        </G>

        {/* Top-left cluster */}
        <G transform="translate(-5, -5)" opacity="0.14">
          <Flower cx={20} cy={30} r={9} petalW={4.5} petalH={10} petalColor="#d4c5f0" centerColor="#9b8ec4" />
          <Flower cx={36} cy={18} r={6} petalW={3} petalH={7} petalColor="#c4e8d4" centerColor="#7ab89c" petals={6} />
          <Flower cx={8} cy={52} r={5} petalW={2.5} petalH={6} petalColor="#c4b0e0" centerColor="#9b8ec4" petals={6} />
        </G>

        {/* Scattered tiny accent flowers */}
        <Flower cx={width * 0.72} cy={height * 0.35} r={3} petalW={1.5} petalH={3.5} petalColor="#c4b0e0" centerColor="#9b8ec4" opacity={0.15} />
        <Flower cx={width * 0.15} cy={height * 0.62} r={4} petalW={2} petalH={4.5} petalColor="#9b8ec4" centerColor="#7ab89c" opacity={0.12} petals={6} />
        <Flower cx={width * 0.85} cy={height * 0.70} r={3} petalW={1.5} petalH={3.5} petalColor="#c4e8d4" centerColor="#7ab89c" opacity={0.13} />
      </Svg>
    </View>
  );
}

function FloralCardAccent() {
  return (
    <Svg width={100} height={100} style={{ position: "absolute", right: -8, top: -8, opacity: 0.28 }}>
      <G transform="translate(100, 0)">
        <Path d="M 0 10 Q -20 40 -30 70 Q -40 90 -20 95" stroke="#9b8ec4" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <Path d="M -24 40 Q -38 30 -35 18" stroke="#9b8ec4" strokeWidth="1.1" fill="none" strokeLinecap="round" />
        <Flower cx={-18} cy={44} r={7} petalW={3.5} petalH={8} petalColor="#c4b0e0" centerColor="#9b8ec4" />
        <Flower cx={-26} cy={68} r={6} petalW={3} petalH={7} petalColor="#d4c5f0" centerColor="#9b8ec4" petals={6} />
        <Flower cx={-35} cy={18} r={4} petalW={2} petalH={5} petalColor="#c4e8d4" centerColor="#7ab89c" petals={6} />
      </G>
    </Svg>
  );
}

// Leaf shape: pointed oval, centered at origin, pointing along Y axis
// hw = half-width, hh = half-height
function LeafShape({ cx, cy, hw, hh, angle, fill, opacity }: {
  cx: number; cy: number; hw: number; hh: number; angle: number; fill: string; opacity: number;
}) {
  const d = `M 0 ${-hh} C ${hw} ${-hh * 0.45} ${hw} ${hh * 0.45} 0 ${hh} C ${-hw} ${hh * 0.45} ${-hw} ${-hh * 0.45} 0 ${-hh} Z`;
  const midrib = `M 0 ${-hh * 0.85} L 0 ${hh * 0.85}`;
  return (
    <G transform={`translate(${cx}, ${cy}) rotate(${angle})`} opacity={opacity}>
      <Path d={d} fill={fill} />
      <Path d={midrib} stroke={fill} strokeWidth="0.6" opacity="0.35" />
    </G>
  );
}

function ForestBackground() {
  const bg1   = "#152419"; // deep shadow leaf
  const bg2   = "#1E3A28"; // mid-background leaf
  const mid1  = "#2A5C3A"; // primary visible leaf
  const mid2  = "#3B6B4A"; // lighter mid leaf
  const fg1   = "#4E7A5C"; // foreground accent

  const W = width;
  const H = height;

  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: "none" }]}>
      <Svg width={W} height={H} style={StyleSheet.absoluteFill}>

        {/* ── LAYER 1 — Background leaves (very soft, large, create depth) ── */}
        {/* Top-right bg cluster */}
        <LeafShape cx={W - 10} cy={30}    hw={28} hh={70} angle={-35} fill={bg1}  opacity={0.18} />
        <LeafShape cx={W + 15} cy={80}    hw={24} hh={60} angle={20}  fill={bg2}  opacity={0.15} />
        <LeafShape cx={W - 30} cy={120}   hw={22} hh={55} angle={-50} fill={bg1}  opacity={0.16} />
        <LeafShape cx={W - 5}  cy={180}   hw={26} hh={65} angle={15}  fill={bg2}  opacity={0.14} />
        {/* Top-left bg */}
        <LeafShape cx={20}     cy={50}    hw={26} hh={65} angle={30}  fill={bg1}  opacity={0.16} />
        <LeafShape cx={-10}    cy={110}   hw={22} hh={55} angle={-25} fill={bg2}  opacity={0.14} />
        {/* Bottom bg */}
        <LeafShape cx={W - 20} cy={H - 60}  hw={30} hh={75} angle={40}  fill={bg1}  opacity={0.18} />
        <LeafShape cx={30}     cy={H - 80}  hw={25} hh={62} angle={-30} fill={bg2}  opacity={0.15} />
        <LeafShape cx={W * 0.5} cy={H - 40} hw={20} hh={50} angle={10}  fill={bg1}  opacity={0.12} />

        {/* ── LAYER 2 — Mid leaves (main visible forest canopy) ── */}
        {/* Top-right cluster */}
        <LeafShape cx={W - 18} cy={20}   hw={18} hh={46} angle={-42} fill={mid1} opacity={0.50} />
        <LeafShape cx={W - 40} cy={55}   hw={16} hh={40} angle={22}  fill={mid2} opacity={0.45} />
        <LeafShape cx={W - 10} cy={90}   hw={20} hh={50} angle={-18} fill={mid1} opacity={0.48} />
        <LeafShape cx={W - 35} cy={130}  hw={15} hh={38} angle={35}  fill={mid2} opacity={0.42} />
        <LeafShape cx={W - 15} cy={165}  hw={17} hh={44} angle={-28} fill={mid1} opacity={0.44} />
        {/* Top-left cluster */}
        <LeafShape cx={12}     cy={30}   hw={17} hh={44} angle={38}  fill={mid1} opacity={0.46} />
        <LeafShape cx={35}     cy={68}   hw={15} hh={38} angle={-22} fill={mid2} opacity={0.42} />
        <LeafShape cx={8}      cy={108}  hw={18} hh={46} angle={50}  fill={mid1} opacity={0.44} />
        <LeafShape cx={38}     cy={148}  hw={14} hh={36} angle={-38} fill={mid2} opacity={0.40} />
        {/* Mid-screen side accents */}
        <LeafShape cx={W - 8}  cy={H * 0.42} hw={16} hh={40} angle={25}  fill={mid1} opacity={0.38} />
        <LeafShape cx={10}     cy={H * 0.50} hw={14} hh={36} angle={-20} fill={mid2} opacity={0.36} />
        {/* Bottom corners */}
        <LeafShape cx={W - 22} cy={H - 40} hw={18} hh={46} angle={-32} fill={mid1} opacity={0.44} />
        <LeafShape cx={W - 48} cy={H - 15} hw={15} hh={38} angle={18}  fill={mid2} opacity={0.40} />
        <LeafShape cx={22}     cy={H - 35} hw={17} hh={44} angle={42}  fill={mid1} opacity={0.42} />
        <LeafShape cx={48}     cy={H - 12} hw={14} hh={36} angle={-15} fill={mid2} opacity={0.38} />

        {/* ── LAYER 3 — Foreground accents (crisp, identity leaves) ── */}
        <LeafShape cx={W - 22} cy={16}   hw={12} hh={30} angle={-55} fill={fg1} opacity={0.65} />
        <LeafShape cx={W - 48} cy={44}   hw={11} hh={28} angle={30}  fill={fg1} opacity={0.60} />
        <LeafShape cx={18}     cy={22}   hw={12} hh={30} angle={50}  fill={fg1} opacity={0.62} />
        <LeafShape cx={44}     cy={52}   hw={10} hh={26} angle={-28} fill={fg1} opacity={0.55} />
        <LeafShape cx={W - 28} cy={H - 30} hw={11} hh={28} angle={38}  fill={fg1} opacity={0.60} />
        <LeafShape cx={24}     cy={H - 28} hw={12} hh={30} angle={-45} fill={fg1} opacity={0.58} />

        {/* Vine stems connecting clusters */}
        <Path d={`M ${W} 0 Q ${W - 30} 60 ${W - 20} 120 Q ${W - 10} 180 ${W - 35} 240`}
          stroke={mid1} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.30" />
        <Path d={`M 0 0 Q 28 50 18 110 Q 8 170 32 220`}
          stroke={mid1} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.28" />
        <Path d={`M ${W} ${H} Q ${W - 28} ${H - 60} ${W - 18} ${H - 120}`}
          stroke={mid2} strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.26" />
        <Path d={`M 0 ${H} Q 26 ${H - 55} 16 ${H - 115}`}
          stroke={mid2} strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.24" />

      </Svg>
    </View>
  );
}

function starPath(cx: number, cy: number, outerR: number, innerR: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const angle = (i * 36 - 90) * (Math.PI / 180);
    const r = i % 2 === 0 ? outerR : innerR;
    pts.push(`${cx + Math.cos(angle) * r} ${cy + Math.sin(angle) * r}`);
  }
  return `M ${pts.join(" L ")} Z`;
}

function palmLeaf(tx: number, ty: number, bx: number, by: number, bulge: number): string {
  const mx = (tx + bx) / 2 + bulge;
  const my = (ty + by) / 2;
  return `M ${tx} ${ty} Q ${mx} ${my - 12} ${bx} ${by} Q ${mx} ${my + 12} ${tx} ${ty} Z`;
}

function leafPath(cx: number, cy: number, len: number, w: number, angleDeg: number): string {
  const rad = (angleDeg * Math.PI) / 180;
  const cos = Math.cos(rad); const sin = Math.sin(rad);
  const tx = cx + cos * len; const ty = cy + sin * len;
  const bx = cx - cos * len; const by = cy - sin * len;
  const px = -sin * w;       const py =  cos * w;
  return `M ${bx} ${by} Q ${cx+px} ${cy+py} ${tx} ${ty} Q ${cx-px} ${cy-py} ${bx} ${by} Z`;
}

function AutumnBackground() {
  const W = width;
  const H = height;

  // Warm autumn palette
  const BR  = "#8B5530"; // branch warm brown
  const LR  = "#CC5418"; // rust (most leaves)
  const LA  = "#D98C10"; // amber
  const LG  = "#E8AC18"; // golden
  const LD  = "#9C3E18"; // dark rust (accent)
  const SUN = "#F5C460"; // golden sun
  const SKY = "#FAE090"; // sun glow
  const CLD = "#F4E0CC"; // cloud cream
  const OLV = "#909858"; // sage olive
  const PMP = "#E27828"; // pumpkin orange
  const PMR = "#C86018"; // pumpkin rib
  const PMG = "#5A8028"; // stem green
  const ACN = "#C88040"; // acorn body
  const ACH = "#7A4818"; // acorn hat
  const MUS = "#F0DEBB"; // mushroom cap
  const MUD = "#CC5018"; // mushroom spots/stem
  const BRY = "#CC5418"; // berries

  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: "none" }]}>
      <Svg width={W} height={H} style={StyleSheet.absoluteFill}>

        {/* Warm cream tint */}
        <Rect x="0" y="0" width={W} height={H} fill="#FBF4E6" opacity="0.50" />

        {/* ── BOTANICAL BRANCH — top-left ── */}
        <G opacity="0.78">
          <Path d="M -8 -8 Q 18 50 30 140"   stroke={BR} strokeWidth="5"   strokeLinecap="round" fill="none" />
          <Path d="M 8  38 Q 42 18 70 28"    stroke={BR} strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <Path d="M 16 72 Q 48 55 66 65"    stroke={BR} strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <Path d="M 4  16 Q 36  2 58 10"    stroke={BR} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </G>
        {/* Branch leaves — filled, no outlines */}
        <Path d={leafPath(68, 30, 13, 5.5,  96)} fill={LA} opacity="0.88" />
        <Path d={leafPath(56, 10, 11, 4.5,  76)} fill={LR} opacity="0.82" />
        <Path d={leafPath(50, 76, 12, 5,   112)} fill={LG} opacity="0.80" />
        <Path d={leafPath(34,  6, 10, 4,    90)} fill={LD} opacity="0.75" />
        {/* Tiny berry dots on branch */}
        <Circle cx="42" cy="20" r="3" fill={BRY} opacity="0.65" />
        <Circle cx="36" cy="26" r="2.5" fill={BRY} opacity="0.55" />

        {/* ── SUN — upper-right, warm & soft ── */}
        <Circle cx={W*0.78} cy={58} r={40} fill={SKY} opacity="0.38" />
        <Circle cx={W*0.78} cy={58} r={28} fill={SKY} opacity="0.45" />
        <Circle cx={W*0.78} cy={58} r={18} fill={SUN} opacity="0.78" />

        {/* ── CLOUDS — two soft fluffy puffs ── */}
        <G opacity="0.58">
          <Circle cx={W*0.60} cy={76} r={16} fill={CLD} />
          <Circle cx={W*0.68} cy={65} r={20} fill={CLD} />
          <Circle cx={W*0.78} cy={76} r={16} fill={CLD} />
        </G>
        <G opacity="0.50">
          <Circle cx={W*0.86} cy={48} r={12} fill={CLD} />
          <Circle cx={W*0.94} cy={44} r={14} fill={CLD} />
        </G>

        {/* ── DRIFTING LEAVES — scattered with natural angles ── */}
        {/* Upper third */}
        <Path d={leafPath(W*0.30, 48,  12, 5,   30)} fill={LA} opacity="0.60" />
        <Path d={leafPath(W*0.48, 28,   9, 3.8,-55)} fill={LR} opacity="0.55" />
        {/* Middle third */}
        <Path d={leafPath(  16, H*0.38, 13, 5.5,-14)} fill={LG} opacity="0.65" />
        <Path d={leafPath(W*0.88, H*0.41, 11, 4.5, 68)} fill={LD} opacity="0.55" />
        <Path d={leafPath(W*0.58, H*0.50, 10, 4,  -40)} fill={LR} opacity="0.52" />
        <Path d={leafPath(W*0.72, H*0.38, 12, 5,   18)} fill={LA} opacity="0.48" />
        {/* Lower third */}
        <Path d={leafPath(  16, H*0.62, 10, 4,   85)} fill={LA} opacity="0.52" />
        <Path d={leafPath(W*0.64, H*0.64, 12, 5, -32)} fill={LD} opacity="0.52" />
        <Path d={leafPath(W*0.36, H*0.72, 11, 4.5, 14)} fill={LR} opacity="0.48" />
        <Path d={leafPath(W*0.82, H*0.74, 13, 5.5,-20)} fill={LG} opacity="0.55" />
        <Path d={leafPath(W*0.20, H*0.80, 10, 4,  108)} fill={LD} opacity="0.48" />
        <Path d={leafPath(W*0.88, H*0.86, 11, 4.5, -8)} fill={LR} opacity="0.50" />

        {/* ── PUMPKIN — bottom-left, cute round ── */}
        <G transform={`translate(72, ${H * 0.78})`} opacity="0.78">
          <Ellipse cx="-13" cy=" 2" rx="17" ry="21" fill={PMP} />
          <Ellipse cx="  0" cy=" 0" rx="20" ry="24" fill={PMP} />
          <Ellipse cx=" 13" cy=" 2" rx="17" ry="21" fill={PMP} />
          <Path d="M -13 -20 Q -18 2 -13 23" stroke={PMR} strokeWidth="1.5" fill="none" opacity="0.55" />
          <Path d="M   0 -23 Q  -5 2   0 26"  stroke={PMR} strokeWidth="1.5" fill="none" opacity="0.55" />
          <Path d="M  13 -20 Q  18 2  13 23"  stroke={PMR} strokeWidth="1.5" fill="none" opacity="0.55" />
          <Path d="M 0 -23 Q 4 -31 3 -40" stroke={PMG} strokeWidth="4" strokeLinecap="round" fill="none" />
          <Path d={leafPath(6, -33, 7, 2.8, -38)} fill={PMG} opacity="0.80" />
        </G>

        {/* ── CUTE MUSHROOM — bottom-left, doodle style ── */}
        <G transform={`translate(28, ${H * 0.72})`} opacity="0.70">
          {/* Stem */}
          <Rect x="-8" y="0" width="16" height="18" rx="4" fill="#EAD5A8" />
          {/* Cap */}
          <Path d="M -18 2 Q -18 -22 0 -26 Q 18 -22 18 2 Z" fill={MUS} />
          <Path d="M -18 2 Q 0 6 18 2" stroke="#C8A878" strokeWidth="1" fill="none" opacity="0.60" />
          {/* Polka dots */}
          <Circle cx=" -5" cy="-14" r="3.5" fill={MUD} opacity="0.55" />
          <Circle cx="  6" cy="-10" r="3"   fill={MUD} opacity="0.50" />
          <Circle cx=" -3" cy="-22" r="2.5" fill={MUD} opacity="0.45" />
          <Circle cx="  9" cy="-20" r="2"   fill={MUD} opacity="0.40" />
        </G>

        {/* ── BERRY BRANCH — lower-left, botanical ── */}
        <G transform={`translate(14, ${H * 0.58})`} opacity="0.60">
          <Path d="M 0 38 Q 2 18 6 0"   stroke={BR} strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <Path d="M 4 20 Q 14 10 20 4" stroke={BR} strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <Path d="M 3 28 Q -6 20 -8 14" stroke={BR} strokeWidth="1.0" fill="none" strokeLinecap="round" />
          <Circle cx="20" cy=" 4" r="3.5" fill={BRY} opacity="0.80" />
          <Circle cx="16" cy="-2" r="3"   fill={BRY} opacity="0.72" />
          <Circle cx="24" cy="-1" r="2.5" fill={BRY} opacity="0.65" />
          <Circle cx="-8" cy="14" r="3.5" fill={BRY} opacity="0.78" />
          <Circle cx="-5" cy=" 8" r="3"   fill={BRY} opacity="0.70" />
        </G>

        {/* ── ACORN — bottom center, doodle ── */}
        <G transform={`translate(${W * 0.50}, ${H * 0.84})`} opacity="0.70">
          <Ellipse cx="0" cy="8" rx="11" ry="11" fill={ACN} />
          <Path d="M -11 4 Q 0 -2 11 4 Q 11 -14 0 -18 Q -11 -14 -11 4 Z" fill={ACH} />
          {/* Crosshatch on cap */}
          <Path d="M -8 -6 Q 0 -10 8 -6"  stroke="#5A3010" strokeWidth="0.8" fill="none" opacity="0.35" />
          <Path d="M -10 -1 Q 0 -5 10 -1" stroke="#5A3010" strokeWidth="0.8" fill="none" opacity="0.30" />
          <Path d="M 0 -18 Q 1 -26 0 -32" stroke={BR} strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </G>

        {/* ── SAGE SPRIG — lower-right, trailing off edge ── */}
        <G transform={`translate(${W * 0.74}, ${H * 0.65})`} opacity="0.55">
          <Path d="M 4 50 Q 0 20 10 -18" stroke={OLV} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <Path d={leafPath( 5, 36, 10, 4,   44)} fill={OLV} />
          <Path d={leafPath( 7, 22, 10, 4,   52)} fill={OLV} />
          <Path d={leafPath( 9,  8, 10, 4,   46)} fill={OLV} />
          <Path d={leafPath(10, -6,  9, 3.5, 54)} fill={OLV} />
        </G>

        {/* ── TINY LEAF DETAIL — right mid, drifting ── */}
        <Path d={leafPath(W - 8, H*0.55, 10, 4, 20)} fill={LA} opacity="0.42" />

      </Svg>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────
// SPRING — cherry blossoms, daisies, lavender, lemonade, birds
// ─────────────────────────────────────────────────────────────────
function SpringBackground() {
  const W = width; const H = height;
  const BR = "#6A8840"; const BL = "#F8B8C4"; const LV = "#B890DC";
  const DW = "#FAFAFA"; const DY = "#F8D840"; const SN = "#F8C848";
  const GN = "#80A840"; const LM = "#F8E040";


  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: "none" }]}>
      <Svg width={W} height={H} style={StyleSheet.absoluteFill}>
        <Rect x="0" y="0" width={W} height={H} fill="#F8F5E6" opacity="0.50" />

        {/* ── BLOSSOM BRANCH — top-left ── */}
        <G opacity="0.75">
          <Path d="M -8 -6 Q 20 40 34 120"        stroke={BR} strokeWidth="4"   strokeLinecap="round" fill="none" />
          <Path d="M 8  36 Q 46 14 80 24"          stroke={BR} strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <Path d="M 18 70 Q 52 50 72 62"          stroke={BR} strokeWidth="2"   strokeLinecap="round" fill="none" />
          <Path d="M 5  14 Q 34  0 56  8"          stroke={BR} strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </G>
        {/* Cherry blossom flowers on branch */}
        <G opacity="0.88"><Flower cx={82} cy={26} r={9}  petalW={4}   petalH={9}   petalColor={BL} centerColor="#F8D040" petals={5} /></G>
        <G opacity="0.82"><Flower cx={58} cy={10} r={7}  petalW={3.2} petalH={7}   petalColor={BL} centerColor="#F8D040" petals={5} /></G>
        <G opacity="0.80"><Flower cx={74} cy={64} r={8}  petalW={3.6} petalH={8}   petalColor={BL} centerColor="#F8D040" petals={5} /></G>
        <G opacity="0.70"><Flower cx={38} cy={6}  r={6}  petalW={2.8} petalH={6}   petalColor={BL} centerColor="#F8D040" petals={5} /></G>
        {/* Falling petals */}
        <Ellipse cx={W*0.26} cy={80}     rx={3} ry={5} fill={BL} opacity="0.50" transform={`rotate(30 ${W*0.26} 80)`} />
        <Ellipse cx={W*0.55} cy={50}     rx={3} ry={5} fill={BL} opacity="0.42" transform={`rotate(-20 ${W*0.55} 50)`} />
        <Ellipse cx={W*0.70} cy={140}    rx={3} ry={5} fill={BL} opacity="0.38" transform={`rotate(50 ${W*0.70} 140)`} />

        {/* ── LARGE TROPICAL FLOWER — upper center ── */}
        <G opacity="0.48">
          <Flower cx={W*0.58} cy={20} r={18} petalW={8} petalH={18} petalColor="#F8A0B8" centerColor="#F8D040" petals={5} />
        </G>

        {/* ── SUN + CLOUDS — upper-right ── */}
        <Circle cx={W*0.80} cy={55} r={36} fill="#FAE890" opacity="0.35" />
        <Circle cx={W*0.80} cy={55} r={22} fill={SN}      opacity="0.70" />
        <G opacity="0.60">
          <Circle cx={W*0.62} cy={75} r={18} fill="#F4EDD8" />
          <Circle cx={W*0.72} cy={64} r={22} fill="#F4EDD8" />
          <Circle cx={W*0.84} cy={76} r={17} fill="#F4EDD8" />
        </G>
        {/* Birds */}
        <Path d={`M${W*0.48} 30 Q${W*0.495} 24 ${W*0.51} 30`} stroke="#A09080" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.42" />
        <Path d={`M${W*0.53} 22 Q${W*0.545} 16 ${W*0.56} 22`} stroke="#A09080" strokeWidth="1.0" fill="none" strokeLinecap="round" opacity="0.34" />

        {/* ── LEMONADE GLASS — right side ── */}
        <G transform={`translate(${W - 22}, ${H * 0.34})`} opacity="0.72">
          <Path d="M -26 -48 L -28 50 L 12 50 L 10 -48 Z" fill="#DDF0C8" opacity="0.45" />
          <Path d="M -26 -48 L -28 50 L 12 50 L 10 -48 Z" stroke="#A8D878" strokeWidth="1.4" fill="none" />
          {/* Lemon slice */}
          <Circle cx="-8" cy="-10" r="14" fill={LM} />
          <Circle cx="-8" cy="-10" r="10" fill="#FBF070" />
          {[0,60,120,180,240,300].map((a,i) => {
            const r2=(a*Math.PI)/180;
            return <Path key={i} d={`M-8 -10 L${-8+Math.cos(r2)*10} ${-10+Math.sin(r2)*10}`} stroke="#C8A020" strokeWidth="0.8" opacity="0.60" />;
          })}
          {/* Ice */}
          <Rect x="-20" y="10" width="14" height="10" rx="3" fill="white" opacity="0.55" />
          <Rect x="-6"  y="16" width="12" height="9"  rx="3" fill="white" opacity="0.50" />
          {/* Straw */}
          <Path d="M 4 52 L 2 -60" stroke="#F4A0A8" strokeWidth="2.2" strokeLinecap="round" />
          {/* Tiny leaf */}
          <Path d={leafPath(0, -50, 8, 3.5, -38)} fill={GN} opacity="0.72" />
        </G>

        {/* ── LAVENDER STEMS — left lower ── */}
        <G transform={`translate(14, ${H * 0.62})`} opacity="0.65">
          {[-10, 0, 10].map((dx, i) => (
            <G key={i} transform={`translate(${dx}, ${i*4})`}>
              <Path d={`M 0 36 Q 1 10 0 -10`} stroke={GN} strokeWidth="1.4" fill="none" strokeLinecap="round" />
              {[-12,-6,0,6,12,18].map((dy2, j) => (
                <Ellipse key={j} cx={j%2===0 ? 3 : -3} cy={dy2} rx="2.5" ry="4"
                  fill={LV} opacity="0.72" transform={`rotate(${j%2===0 ? 15 : -15} ${j%2===0?3:-3} ${dy2})`} />
              ))}
            </G>
          ))}
        </G>

        {/* ── DAISIES — bottom ── */}
        <G opacity="0.70">
          <Flower cx={W*0.30} cy={H*0.88} r={14} petalW={5}   petalH={13}  petalColor={DW} centerColor={DY} petals={8} />
          <Flower cx={W*0.44} cy={H*0.90} r={10} petalW={3.8} petalH={10}  petalColor={DW} centerColor={DY} petals={8} />
          <Flower cx={W*0.14} cy={H*0.92} r={12} petalW={4.5} petalH={11}  petalColor={DW} centerColor={DY} petals={8} />
        </G>
        {/* Small wildflowers */}
        <G opacity="0.58">
          <Flower cx={W*0.68} cy={H*0.86} r={8}  petalW={3}   petalH={8}   petalColor="#F4A0B8" centerColor={DY} petals={5} />
          <Flower cx={W*0.82} cy={H*0.80} r={7}  petalW={2.5} petalH={7}   petalColor={LV} centerColor={DY} petals={5} />
          <Flower cx={W*0.20} cy={H*0.78} r={6}  petalW={2.5} petalH={6}   petalColor="#F8D040" centerColor={GN} petals={5} />
        </G>

        {/* Scattered small leaves */}
        <Path d={leafPath(W*0.38, H*0.52, 9, 3.8, 18)}  fill={GN} opacity="0.42" />
        <Path d={leafPath(W*0.72, H*0.60, 8, 3.2, -28)} fill={GN} opacity="0.38" />
        <Path d={leafPath(W*0.86, H*0.44, 7, 3,    45)} fill={GN} opacity="0.35" />

      </Svg>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────
// FRUIT — pineapple, watermelon, cherries, banana, smoothie bowl
// ─────────────────────────────────────────────────────────────────
function FruitBackground() {
  const W = width; const H = height;
  const WM  = "#E85858"; const WMG = "#7DC840"; const WMW = "#F8E8E0";
  const BAN = "#F5D428"; const ONG = "#F59030"; const CRY = "#D02828";
  const BLB = "#6060C8"; const KIW = "#5A9030"; const PIK = "#F4A0B0";
  const PMP = "#F0C030"; const GN  = "#5A8828"; const SMO = "#F8A8B8";

  const seed = (x: number, y: number) =>
    <Ellipse cx={x} cy={y} rx="1.8" ry="2.8" fill="#1A1A1A" opacity="0.50" />;

  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: "none" }]}>
      <Svg width={W} height={H} style={StyleSheet.absoluteFill}>
        <Rect x="0" y="0" width={W} height={H} fill="#FFF0EC" opacity="0.55" />

        {/* ── WATERMELON SLICE — top-right ── */}
        <G transform={`translate(${W - 10}, 18)`} opacity="0.80">
          <Path d="M 0 0 L -55 -38 Q -30 -62 -2 -48 Z" fill={WMG} />
          <Path d="M 0 0 L -52 -36 Q -28 -57 -2 -46 Z" fill={WMW} />
          <Path d="M 0 0 L -48 -33 Q -26 -52 -2 -43 Z" fill={WM} />
          {seed(-32, -28)}{seed(-18, -36)}{seed(-40, -20)}{seed(-24, -18)}{seed(-12, -28)}
        </G>

        {/* ── CHERRY PAIR — upper-left area ── */}
        <G transform={`translate(${W*0.28}, 32)`} opacity="0.82">
          <Path d="M 0 0 Q -5 -16 -16 -24" stroke={GN} strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <Path d="M 0 0 Q 5 -16 16 -24"   stroke={GN} strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <Path d={leafPath(-8, -16, 8, 3.5, -55)} fill={GN} opacity="0.80" />
          <Circle cx="-16" cy="-24" r="10" fill={CRY} />
          <Circle cx="-16" cy="-24" r="6"  fill="#E85050" opacity="0.50" />
          <Circle cx=" 16" cy="-24" r="10" fill={CRY} />
          <Circle cx=" 16" cy="-24" r="6"  fill="#E85050" opacity="0.50" />
        </G>

        {/* ── BANANA — upper area ── */}
        <G transform={`translate(${W*0.55}, 55)`} opacity="0.72">
          <Path d="M -18 -12 Q 0 -30 20 -16 Q 22 0 10 10 Q -6 16 -18 -12 Z" fill={BAN} />
          <Path d="M -18 -12 Q -10 -4 10 10" stroke="#C8A020" strokeWidth="1.2" fill="none" opacity="0.55" />
          <Path d="M -18 -12 Q -20 -18 -14 -20" stroke="#9A8020" strokeWidth="2" strokeLinecap="round" fill="none" />
        </G>

        {/* ── ORANGE HALF — right of progress card ── */}
        <G transform={`translate(${W - 15}, ${H * 0.42})`} opacity="0.78">
          <Path d="M -30 0 A 30 30 0 0 1 0 -30 A 30 30 0 0 1 30 0 Z" fill={ONG} />
          <Path d="M 0 -30 L 0 0"   stroke="#D87020" strokeWidth="1.2" fill="none" opacity="0.60" />
          <Path d="M -30 0 Q -15 0 0 0 Q 15 0 30 0" stroke="#D87020" strokeWidth="1.2" fill="none" opacity="0.60" />
          <Path d="M -21 -21 L -8 -8" stroke="#D87020" strokeWidth="1" fill="none" opacity="0.50" />
          <Path d="M  21 -21 L  8 -8" stroke="#D87020" strokeWidth="1" fill="none" opacity="0.50" />
          <Circle cx="0" cy="0" r="6" fill="#F8C080" />
        </G>

        {/* ── SCATTERED BLUEBERRIES ── */}
        {[[W*0.12,H*0.36],[W*0.08,H*0.44],[W*0.18,H*0.40],[W*0.82,H*0.50],[W*0.90,H*0.57],[W*0.76,H*0.54]].map(([x,y],i) => (
          <G key={i}>
            <Circle cx={x} cy={y} r="7" fill={BLB} opacity="0.72" />
            <Circle cx={x-2} cy={y-2} r="2.5" fill="white" opacity="0.35" />
            <Path d={`M${x-3} ${y-7} Q${x} ${y-9} ${x+3} ${y-7}`} stroke="#3A38A0" strokeWidth="0.8" fill="none" opacity="0.65" />
          </G>
        ))}

        {/* ── STRAWBERRY — left side ── */}
        <G transform={`translate(18, ${H * 0.56})`} opacity="0.75">
          <Path d="M 0 -16 Q 14 -16 16 0 Q 16 14 0 20 Q -16 14 -16 0 Q -16 -16 0 -16 Z" fill="#E84040" />
          <Path d={leafPath(0, -18, 8, 3.5, 0)}   fill={GN} />
          <Path d={leafPath(-6,-18, 6, 2.5, -30)} fill={GN} />
          <Path d={leafPath( 6,-18, 6, 2.5,  30)} fill={GN} />
          {[[-5,-4],[5,-4],[0,4],[-8,6],[8,6],[-4,12],[4,12]].map(([sx,sy],i)=>(
            <Ellipse key={i} cx={sx} cy={sy} rx="1.5" ry="2" fill="#F8F0E8" opacity="0.70" />
          ))}
        </G>

        {/* ── PINK WAVE HILLS — bottom ── */}
        <Path d={`M 0 ${H*0.82} Q ${W*0.25} ${H*0.75} ${W*0.50} ${H*0.82} Q ${W*0.75} ${H*0.89} ${W} ${H*0.82} L ${W} ${H} L 0 ${H} Z`}
          fill={PIK} opacity="0.40" />
        <Path d={`M 0 ${H*0.88} Q ${W*0.30} ${H*0.80} ${W*0.60} ${H*0.88} Q ${W*0.80} ${H*0.95} ${W} ${H*0.88} L ${W} ${H} L 0 ${H} Z`}
          fill={SMO} opacity="0.30" />

        {/* ── PINEAPPLE — bottom-left ── */}
        <G transform={`translate(38, ${H * 0.80})`} opacity="0.82">
          {/* Body */}
          <Ellipse cx="0" cy="20" rx="24" ry="30" fill={PMP} />
          {/* Diamond grid */}
          {[[-12,-5],[-4,-10],[4,-5],[12,-10],[-8,5],[0,0],[8,5],[-12,15],[-4,10],[4,15],[12,10]].map(([dx,dy],i)=>(
            <Path key={i} d={`M${dx} ${dy+20} L${dx-7} ${dy+30} L${dx} ${dy+40} L${dx+7} ${dy+30} Z`}
              stroke="#C0980A" strokeWidth="0.9" fill="none" opacity="0.55" />
          ))}
          {/* Crown leaves */}
          {[-20,-10,0,10,20].map((dx,i)=>(
            <Path key={i} d={`M 0 -10 Q ${dx*0.5} ${-20-i*3} ${dx} ${-30-Math.abs(dx)*0.4}`}
              stroke={GN} strokeWidth={2.8-Math.abs(i-2)*0.5} fill="none" strokeLinecap="round" opacity="0.88" />
          ))}
        </G>

        {/* ── KIWI HALF — bottom center ── */}
        <G transform={`translate(${W*0.46}, ${H * 0.88})`} opacity="0.78">
          <Circle cx="0" cy="0" r="18" fill={KIW} />
          <Circle cx="0" cy="0" r="15" fill="#C8E888" />
          <Circle cx="0" cy="0" r="5"  fill="#F8F0B8" />
          {[0,45,90,135,180,225,270,315].map((a,i)=>{
            const rd=(a*Math.PI)/180;
            return <Path key={i} d={`M0 0 L${Math.cos(rd)*15} ${Math.sin(rd)*15}`}
              stroke={KIW} strokeWidth="1.2" opacity="0.55" />;
          })}
          {[0,45,90,135,180,225,270,315].map((a,i)=>{
            const rd=(a*Math.PI)/180;
            return <Ellipse key={i} cx={Math.cos(rd)*10} cy={Math.sin(rd)*10} rx="1.8" ry="2.8"
              fill="#2A3A18" opacity="0.55" transform={`rotate(${a} ${Math.cos(rd)*10} ${Math.sin(rd)*10})`} />;
          })}
        </G>

        {/* ── SMOOTHIE GLASS — right side ── */}
        <G transform={`translate(${W - 18}, ${H * 0.60})`} opacity="0.75">
          <Path d="M -22 -35 L -24 35 L 10 35 L 8 -35 Z" fill={SMO} opacity="0.55" />
          <Path d="M -22 -35 L -24 35 L 10 35 L 8 -35 Z" stroke="#E07890" strokeWidth="1.4" fill="none" />
          <Path d="-M 22 -35 Q -8 -26 8 -35" stroke="#E07890" strokeWidth="1" fill="none" opacity="0.50" />
          {/* Straw */}
          <Path d="M 4 38 L 6 -50" stroke="#F8A040" strokeWidth="2.2" strokeLinecap="round" />
          {/* Fruits floating */}
          <Circle cx="-8" cy="-10" r="8" fill={WM} opacity="0.75" />
          {seed(-10,-8)}{seed(-6,-14)}{seed(-4,-8)}
          <Circle cx="-6" cy="10" r="6" fill={BLB} opacity="0.75" />
        </G>

      </Svg>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────
// WINTER — snow, pine trees, penguin, whale, cocoa mug
// ─────────────────────────────────────────────────────────────────
function WinterBackground() {
  const W = width; const H = height;
  const ICE = "#D4E8F4"; const SNW = "#F0F8FF"; const PNE = "#4878A0";
  const WHL = "#6890B8"; const BRD = "#9ABCD4"; const MCG = "#D4E8F4";
  const PBK = "#2A3A4A"; const PWT = "#F0F8FF"; const POG = "#F8A840";
  const PHT = "#4888C0"; const BRY = "#D85858"; const STW = "#E8A090";

  function snowflake(cx: number, cy: number, r: number, op: number) {
    const lines = [0,30,60,90,120,150].map(a => {
      const rd = (a*Math.PI)/180;
      return `M ${cx} ${cy} L ${cx+Math.cos(rd)*r} ${cy+Math.sin(rd)*r} M ${cx} ${cy} L ${cx-Math.cos(rd)*r} ${cy-Math.sin(rd)*r}`;
    });
    return <Path d={lines.join(' ')} stroke={SNW} strokeWidth="1.2" fill="none" opacity={op} strokeLinecap="round" />;
  }

  function pineTree(cx: number, cy: number, h: number, op: number) {
    const w = h * 0.45;
    return (
      <G opacity={op}>
        <Path d={`M ${cx} ${cy-h} L ${cx-w} ${cy} L ${cx+w} ${cy} Z`}   fill={PNE} />
        <Path d={`M ${cx} ${cy-h*0.65} L ${cx-w*1.2} ${cy-h*0.25} L ${cx+w*1.2} ${cy-h*0.25} Z`} fill={PNE} />
        <Path d={`M ${cx} ${cy-h*0.35} L ${cx-w*1.4} ${cy-h*0.55+h*0.6} L ${cx+w*1.4} ${cy-h*0.55+h*0.6} Z`} fill={PNE} />
        {/* Snow caps */}
        <Path d={`M ${cx} ${cy-h} L ${cx-w*0.3} ${cy-h+h*0.12} L ${cx+w*0.3} ${cy-h+h*0.12} Z`} fill={SNW} opacity="0.85" />
        <Path d={`M ${cx} ${cy-h*0.65} L ${cx-w*0.35} ${cy-h*0.65+h*0.12} L ${cx+w*0.35} ${cy-h*0.65+h*0.12} Z`} fill={SNW} opacity="0.72" />
        <Rect x={cx-4} y={cy} width="8" height={h*0.18} rx="2" fill="#6B4A2A" />
      </G>
    );
  }

  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: "none" }]}>
      <Svg width={W} height={H} style={StyleSheet.absoluteFill}>
        <Rect x="0" y="0" width={W} height={H} fill="#DCE8F4" opacity="0.55" />

        {/* ── WHALE — top-right ── */}
        <G transform={`translate(${W - 30}, 55)`} opacity="0.65">
          <Path d="M -70 10 Q -60 -18 -30 -18 Q 0 -18 14 0 Q 0 18 -30 18 Q -60 18 -70 10 Z" fill={WHL} />
          <Path d="M -70 10 L -86 -4 L -78 -4 L -86 20 L -78 18 L -72 10" fill={WHL} />
          <Circle cx="-15" cy="-8" r="3.5" fill={SNW} opacity="0.88" />
          <Circle cx="-15" cy="-8" r="2"   fill={PBK} opacity="0.70" />
          <Path d="-14 -15 Q -12 -24 -14 -32" stroke={ICE} strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.60" />
        </G>

        {/* ── SNOWFLAKES — scattered ── */}
        {snowflake(W*0.12, 48,  10, 0.60)}
        {snowflake(W*0.30, 22,  14, 0.55)}
        {snowflake(W*0.55, 68,   8, 0.50)}
        {snowflake(W*0.78, 110, 11, 0.48)}
        {snowflake(W*0.20, H*0.42, 9,  0.42)}
        {snowflake(W*0.88, H*0.55, 12, 0.45)}
        {snowflake(W*0.45, H*0.65, 8,  0.40)}
        {snowflake(W*0.10, H*0.72, 10, 0.38)}
        {snowflake(W*0.65, H*0.80, 9,  0.42)}

        {/* Birds */}
        <Path d={`M${W*0.42} 30 Q${W*0.435} 24 ${W*0.45} 30`} stroke={BRD} strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.45" />
        <Path d={`M${W*0.48} 22 Q${W*0.495} 16 ${W*0.51} 22`} stroke={BRD} strokeWidth="1.0" fill="none" strokeLinecap="round" opacity="0.35" />

        {/* ── PINE TREES — left side ── */}
        {pineTree(24,  H*0.56, 90,  0.72)}
        {pineTree(60,  H*0.58, 72,  0.60)}
        {pineTree(W-28, H*0.50, 80, 0.50)}

        {/* ── HOT COCOA MUG — right of progress card ── */}
        <G transform={`translate(${W - 22}, ${H * 0.35})`} opacity="0.78">
          <Path d="M -32 25 L -30 -28 L 14 -28 L 16 25 Q -8 30 -32 25 Z" fill={MCG} />
          <Path d="M -32 25 L -30 -28 L 14 -28 L 16 25 Q -8 30 -32 25 Z" stroke="#90B8D0" strokeWidth="1.2" fill="none" opacity="0.65" />
          <Ellipse cx="-8" cy="-28" rx="23" ry="5" fill={MCG} />
          <Ellipse cx="-8" cy="-28" rx="23" ry="5" stroke="#90B8D0" strokeWidth="1" fill="none" opacity="0.65" />
          {/* Whipped cream swirl */}
          <Path d="M -20 -30 Q -8 -42 4 -30 Q -4 -48 -8 -52 Q -16 -48 -20 -30 Z" fill={SNW} opacity="0.90" />
          {/* Handle */}
          <Path d="M 14 -18 Q 26 -18 26 -5 Q 26 8 14 8" stroke="#90B8D0" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          {/* Snowflake on mug */}
          {[0,30,60,90,120,150].map((a,i) => {
            const rd=(a*Math.PI)/180;
            return <Path key={i} d={`M -8 -4 L ${-8+Math.cos(rd)*9} ${-4+Math.sin(rd)*9} M -8 -4 L ${-8-Math.cos(rd)*9} ${-4-Math.sin(rd)*9}`}
              stroke="#90B8D0" strokeWidth="0.9" fill="none" opacity="0.60" />;
          })}
        </G>

        {/* ── SNOW HILLS — bottom ── */}
        <Path d={`M 0 ${H*0.82} Q ${W*0.20} ${H*0.75} ${W*0.40} ${H*0.82} Q ${W*0.55} ${H*0.87} ${W*0.70} ${H*0.82} Q ${W*0.85} ${H*0.77} ${W} ${H*0.82} L ${W} ${H} L 0 ${H} Z`}
          fill={SNW} opacity="0.75" />
        <Path d={`M 0 ${H*0.88} Q ${W*0.25} ${H*0.82} ${W*0.50} ${H*0.88} Q ${W*0.75} ${H*0.94} ${W} ${H*0.88} L ${W} ${H} L 0 ${H} Z`}
          fill={SNW} opacity="0.60" />

        {/* ── BERRY BRANCHES — bottom ── */}
        <G transform={`translate(${W*0.55}, ${H * 0.76})`} opacity="0.65">
          <Path d="M 0 35 Q -2 15 -8 -5"   stroke="#4878A0" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <Path d="M -2 20 Q 12 10 18 2"   stroke="#4878A0" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <Path d="M -4 8  Q -16 2 -18 -6" stroke="#4878A0" strokeWidth="1.0" fill="none" strokeLinecap="round" />
          <Circle cx="18"  cy=" 2" r="5" fill={BRY} opacity="0.82" />
          <Circle cx="14"  cy="-4" r="4" fill={BRY} opacity="0.72" />
          <Circle cx="-18" cy="-6" r="5" fill={BRY} opacity="0.80" />
          <Circle cx="-14" cy="-12" r="4" fill={BRY} opacity="0.70" />
          <Circle cx="-8"  cy="-5"  r="3" fill={BRY} opacity="0.60" />
        </G>

        {/* ── PENGUIN — bottom-left ── */}
        <G transform={`translate(48, ${H * 0.77})`} opacity="0.85">
          {/* Body */}
          <Ellipse cx="0" cy="28" rx="24" ry="30" fill={PBK} />
          {/* Belly */}
          <Ellipse cx="0" cy="34" rx="14" ry="20" fill={PWT} />
          {/* Eyes */}
          <Circle cx="-8" cy="8" r="5" fill={PWT} />
          <Circle cx=" 8" cy="8" r="5" fill={PWT} />
          <Circle cx="-8" cy="8" r="3" fill={PBK} />
          <Circle cx=" 8" cy="8" r="3" fill={PBK} />
          <Circle cx="-7" cy="7" r="1.2" fill={PWT} />
          <Circle cx=" 9" cy="7" r="1.2" fill={PWT} />
          {/* Beak */}
          <Path d="M -5 16 Q 0 22 5 16 Q 0 14 -5 16 Z" fill={POG} />
          {/* Wings */}
          <Path d="M -24 20 Q -34 26 -32 40 Q -28 36 -24 44" stroke={PBK} strokeWidth="8" fill="none" strokeLinecap="round" />
          <Path d="M  24 20 Q  34 26  32 40 Q  28 36  24 44" stroke={PBK} strokeWidth="8" fill="none" strokeLinecap="round" />
          {/* Feet */}
          <Path d="M -10 56 L -16 64 L -4 64 Z" fill={POG} />
          <Path d="M  10 56 L   4 64 L 16 64 Z" fill={POG} />
          {/* Hat */}
          <Rect x="-14" y="-14" width="28" height="18" rx="4" fill={PHT} />
          <Rect x="-16" y="-14" width="32" height="5"  rx="2.5" fill={PHT} opacity="0.80" />
          <Circle cx="0" cy="-18" r="5" fill={PWT} />
          {/* Hat stripe */}
          <Rect x="-14" y="-7" width="28" height="4" rx="1" fill={PWT} opacity="0.55" />
          {/* Scarf */}
          <Path d="M -22 22 Q 0 26 22 22" stroke="#E85858" strokeWidth="5" fill="none" strokeLinecap="round" />
        </G>

      </Svg>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────
// OCEAN — coral, starfish, sailboat, bubbles, seashells
// ─────────────────────────────────────────────────────────────────
function OceanBackground() {
  const W = width; const H = height;
  const TEA = "#48B0B8"; const PUR = "#8870C8"; const PIK = "#E880A8";
  const STA = "#E8A058"; const SHL = "#F0E4D0"; const BOA = "#F0F8FF";
  const BUB = "#C0D8F0"; const FSH = "#78B8E0"; const SND = "#D4C090";
  const ALG = "#50A890"; const WAV = "#A8C8E8"; const PBK = "#2A3A4A";

  function coral(cx: number, cy: number, h: number, col: string, op: number) {
    return (
      <G opacity={op}>
        <Path d={`M ${cx} ${cy} Q ${cx-8} ${cy-h*0.4} ${cx-12} ${cy-h*0.7} Q ${cx-6} ${cy-h} ${cx} ${cy-h*0.85}`}
          stroke={col} strokeWidth="5" fill="none" strokeLinecap="round" />
        <Path d={`M ${cx} ${cy} Q ${cx+8} ${cy-h*0.4} ${cx+12} ${cy-h*0.7} Q ${cx+6} ${cy-h} ${cx} ${cy-h*0.85}`}
          stroke={col} strokeWidth="5" fill="none" strokeLinecap="round" />
        <Path d={`M ${cx} ${cy} Q ${cx-3} ${cy-h*0.6} ${cx} ${cy-h}`}
          stroke={col} strokeWidth="5" fill="none" strokeLinecap="round" />
        <Path d={`M ${cx-12} ${cy-h*0.7} Q ${cx-18} ${cy-h*0.85} ${cx-14} ${cy-h}`} stroke={col} strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <Path d={`M ${cx+12} ${cy-h*0.7} Q ${cx+18} ${cy-h*0.85} ${cx+14} ${cy-h}`} stroke={col} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      </G>
    );
  }

  function star5(cx: number, cy: number, r: number, col: string, op: number) {
    const pts = Array.from({length:10},(_,i)=>{
      const a=(i*Math.PI/5)-Math.PI/2; const ri=i%2===0?r:r*0.42;
      return `${cx+Math.cos(a)*ri} ${cy+Math.sin(a)*ri}`;
    });
    return <Path d={`M ${pts.join(' L ')} Z`} fill={col} opacity={op} />;
  }

  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: "none" }]}>
      <Svg width={W} height={H} style={StyleSheet.absoluteFill}>
        <Rect x="0" y="0" width={W} height={H} fill="#C8D8EE" opacity="0.55" />

        {/* ── SAILBOAT — top-left ── */}
        <G transform={`translate(44, 52)`} opacity="0.65">
          <Path d="M 0 0 L -14 28 L 14 28 Z" fill={BOA} />
          <Path d="M 0 0 L 14 28 L 28 20 Z" fill="#D8EEF8" />
          <Path d="M -14 28 L 14 28" stroke="#A0B8C8" strokeWidth="2" strokeLinecap="round" />
          <Path d="M 0 0 L 0 28" stroke="#A0B8C8" strokeWidth="1.5" />
          <Path d="M -20 30 Q 0 26 20 30" stroke="#A0B8C8" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        </G>

        {/* ── BUBBLES — scattered left ── */}
        {[[18,130],[10,160],[28,190],[14,220],[32,155],[8,250],[22,280]].map(([bx,by],i)=>(
          <Circle key={i} cx={bx} cy={by} r={[6,4,7,5,4,6,5][i]} fill="none" stroke={BUB} strokeWidth="1.2" opacity={[0.55,0.48,0.60,0.50,0.42,0.52,0.45][i]} />
        ))}

        {/* Birds */}
        <Path d={`M${W*0.55} 28 Q${W*0.565} 22 ${W*0.58} 28`} stroke="#90A8C0" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.42" />
        <Path d={`M${W*0.60} 18 Q${W*0.615} 12 ${W*0.63} 18`} stroke="#90A8C0" strokeWidth="1.0" fill="none" strokeLinecap="round" opacity="0.34" />

        {/* ── TALL CORALS — right of progress card ── */}
        {coral(W-18, H*0.42, 130, TEA, 0.78)}
        {coral(W-46, H*0.45, 100, PUR, 0.70)}
        {coral(W-78, H*0.50,  80, PIK, 0.62)}

        {/* ── STARFISH — left side ── */}
        {star5(24, H*0.44, 22, STA, 0.72)}
        {star5(16, H*0.72, 16, "#E87040", 0.60)}
        {star5(W*0.70, H*0.76, 18, STA, 0.58)}

        {/* ── WATER / SANDY BOTTOM ── */}
        <Path d={`M 0 ${H*0.78} Q ${W*0.25} ${H*0.72} ${W*0.50} ${H*0.78} Q ${W*0.75} ${H*0.84} ${W} ${H*0.78} L ${W} ${H} L 0 ${H} Z`}
          fill={WAV} opacity="0.45" />
        <Path d={`M 0 ${H*0.84} Q ${W*0.30} ${H*0.78} ${W*0.60} ${H*0.84} Q ${W*0.80} ${H*0.90} ${W} ${H*0.84} L ${W} ${H} L 0 ${H} Z`}
          fill="#B0C8E0" opacity="0.40" />
        <Path d={`M 0 ${H*0.90} Q ${W*0.35} ${H*0.86} ${W*0.70} ${H*0.90} Q ${W*0.85} ${H*0.94} ${W} ${H*0.90} L ${W} ${H} L 0 ${H} Z`}
          fill={SND} opacity="0.50" />

        {/* ── CORAL BOTTOM ROW ── */}
        {coral(W*0.18, H*0.88, 70, TEA, 0.68)}
        {coral(W*0.40, H*0.90, 55, ALG, 0.60)}
        {coral(W*0.62, H*0.88, 65, PUR, 0.65)}
        {coral(W*0.84, H*0.90, 50, PIK, 0.58)}

        {/* ── SEASHELLS — bottom ── */}
        <G transform={`translate(${W*0.28}, ${H*0.88})`} opacity="0.68">
          <Path d="M 0 14 Q 14 6 14 -4 Q 14 -14 0 -16 Q -14 -14 -14 -4 Q -14 6 0 14 Z" fill="none" stroke={SHL} strokeWidth="1.8" />
          <Path d="M 0 14 L 0 -16" stroke={SHL} strokeWidth="1" fill="none" opacity="0.65" />
          <Path d="M 0 14 Q 10 2 8 -10" stroke={SHL} strokeWidth="0.9" fill="none" opacity="0.52" />
          <Path d="M 0 14 Q -10 2 -8 -10" stroke={SHL} strokeWidth="0.9" fill="none" opacity="0.52" />
        </G>
        <G transform={`translate(${W*0.52}, ${H*0.90})`} opacity="0.60">
          <Path d="M 0 0 Q 12 -8 10 -20 Q 2 -28 -4 -20 Q -10 -10 0 0 Z" fill={SHL} opacity="0.80" />
          <Path d="M 0 0 Q 0 -14 2 -20" stroke="#C0A888" strokeWidth="0.9" fill="none" opacity="0.55" />
        </G>

        {/* ── SMALL FISH — lower ── */}
        {[[W*0.30, H*0.72, 1],[W*0.50, H*0.68,-1],[W*0.65, H*0.74, 1]].map(([fx,fy,d],i)=>(
          <G key={i} transform={`translate(${fx}, ${fy})`} opacity="0.52">
            <Ellipse cx={0} cy={0} rx="10" ry="6" fill={FSH} />
            <Path d={`M ${d*10} 0 L ${d*18} -5 L ${d*18} 5 Z`} fill={FSH} />
            <Circle cx={d*-5} cy={-1} r="2" fill={PBK} opacity="0.65" />
          </G>
        ))}

        {/* Bubbles lower */}
        {[[W*0.20,H*0.65],[W*0.38,H*0.60],[W*0.72,H*0.62],[W*0.90,H*0.68]].map(([bx,by],i)=>(
          <Circle key={i} cx={bx} cy={by} r={[4,6,5,4][i]} fill="none" stroke={BUB} strokeWidth="1" opacity={[0.45,0.52,0.48,0.40][i]} />
        ))}

      </Svg>
    </View>
  );
}

function SummerBackground() {
  const W = width;
  const H = height;

  const SUN_Y   = "#F5C518";
  const SUN_G   = "#FAE080";
  const RAY_C   = "#E8B010";
  const HAT_C   = "#F0DDB0";
  const HAT_B   = "#C8A860";
  const HAT_R   = "#F4909A";
  const PALM_C  = "#7AAB5A";
  const BIRD_C  = "#9A9080";
  const STAR_C  = "#F4956A";
  const GLASS_C = "#C8E8F4";
  const WAVE_C  = "#B8DFF0";
  const WAVE_D  = "#90C8E4";
  const SHELL_C = "#7EC8E8";
  const LEM_Y   = "#F5D050";
  const LEM_L   = "#F8E870";
  const CORAL   = "#E87878";
  const STRAW_P = "#F4A0A8";

  const waveY = H * 0.80;

  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: "none" }]}>
      <Svg width={W} height={H} style={StyleSheet.absoluteFill}>

        {/* SUN — simple circle + short rays, upper-right */}
        <Circle cx={W * 0.60} cy={72} r={22} fill={SUN_G} opacity="0.40" />
        <Circle cx={W * 0.60} cy={72} r={16} fill={SUN_Y} opacity="0.85" />
        {[0,30,60,90,120,150,180,210,240,270,300,330].map((a, i) => {
          const rad = (a * Math.PI) / 180;
          return <Path key={i}
            d={`M${W*0.60 + Math.cos(rad)*19} ${72+Math.sin(rad)*19} L${W*0.60+Math.cos(rad)*27} ${72+Math.sin(rad)*27}`}
            stroke={RAY_C} strokeWidth="2" strokeLinecap="round" opacity="0.55" />;
        })}

        {/* BIRDS — 2 tiny V's near the sun */}
        <Path d={`M${W*0.38} 44 Q${W*0.39} 38 ${W*0.40} 44`} stroke={BIRD_C} strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.45" />
        <Path d={`M${W*0.43} 36 Q${W*0.44} 30 ${W*0.45} 36`} stroke={BIRD_C} strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.38" />

        {/* PALM — 3 thin lines bleeding from top-right corner */}
        <G opacity="0.38">
          <Path d={`M ${W} 0 Q ${W-30} 55 ${W-65} 105`} stroke={PALM_C} strokeWidth="3" strokeLinecap="round" fill="none" />
          <Path d={`M ${W} 5 Q ${W-55} 20 ${W-100} 28`} stroke={PALM_C} strokeWidth="2" strokeLinecap="round" fill="none" />
          <Path d={`M ${W} 5 Q ${W-42} 40 ${W-80} 70`}  stroke={PALM_C} strokeWidth="2" strokeLinecap="round" fill="none" />
        </G>

        {/* HAT — upper-left, partially bleeds off left edge */}
        <G transform="translate(8, 75)" opacity="0.65">
          <Ellipse cx="0" cy="0" rx="42" ry="10" fill={HAT_C} stroke={HAT_B} strokeWidth="1" />
          <Path d="M -26 -1 Q -24 -36 0 -40 Q 24 -36 26 -1 Z" fill={HAT_C} stroke={HAT_B} strokeWidth="1" />
          <Path d="M -26 -6 Q 0 -13 26 -6" stroke={HAT_R} strokeWidth="5" strokeLinecap="round" fill="none" />
        </G>

        {/* STARFISH — 2 small, left edge */}
        <Path d={starPath(14, H * 0.45, 10, 4)} fill={STAR_C} opacity="0.45" />
        <Path d={starPath(20, H * 0.54,  8, 3)} fill={STAR_C} opacity="0.35" />

        {/* GLASS — right edge, half off screen, just outline + straw */}
        <G transform={`translate(${W - 6}, ${H * 0.38})`} opacity="0.50">
          <Path d="M -14 -55 L -10 35 L 10 35 L 14 -55 Z" fill={GLASS_C} opacity="0.30" />
          <Path d="M -14 -55 L -10 35 L 10 35 L 14 -55 Z" stroke={WAVE_D} strokeWidth="1.4" fill="none" />
          <Rect x="-10" y="-36" width="9"  height="8"  rx="2" fill="#D8EFFF" opacity="0.75" />
          <Rect x="  2" y="-42" width="9"  height="10" rx="2" fill="#D8EFFF" opacity="0.65" />
          <Path d="M 8 35 L 14 -70" stroke={STRAW_P} strokeWidth="2" strokeLinecap="round" />
        </G>

        {/* CORAL SQUIGGLE — one simple wavy stroke */}
        <Path
          d={`M ${W*0.28} ${H*0.61} Q ${W*0.36} ${H*0.595} ${W*0.44} ${H*0.61} Q ${W*0.52} ${H*0.625} ${W*0.60} ${H*0.61}`}
          stroke={CORAL} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.50" />

        {/* WAVE — soft fill, bottom of screen */}
        <Path
          d={`M 0 ${waveY} Q ${W*0.25} ${waveY-22} ${W*0.50} ${waveY} Q ${W*0.75} ${waveY+22} ${W} ${waveY} L ${W} ${H} L 0 ${H} Z`}
          fill={WAVE_C} opacity="0.55" />
        <Path
          d={`M 0 ${waveY} Q ${W*0.25} ${waveY-22} ${W*0.50} ${waveY} Q ${W*0.75} ${waveY+22} ${W} ${waveY}`}
          stroke={WAVE_D} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.60" />

        {/* SEASHELL — left in wave, outline only */}
        <G transform={`translate(28, ${waveY + 38})`} opacity="0.62">
          <Path d="M 0 8 Q 18 0 18 -14 Q 18 -28 8 -32 Q 0 -36 -8 -32 Q -18 -28 -18 -14 Q -18 0 0 8 Z"
            fill="none" stroke={SHELL_C} strokeWidth="1.5" />
          <Path d="M 0 8 L 0 -32"       stroke={SHELL_C} strokeWidth="1"   fill="none" opacity="0.70" />
          <Path d="M 0 8 Q 12 -6 12 -24" stroke={SHELL_C} strokeWidth="0.9" fill="none" opacity="0.55" />
          <Path d="M 0 8 Q -12 -6 -12 -24" stroke={SHELL_C} strokeWidth="0.9" fill="none" opacity="0.55" />
        </G>

        {/* LEMON SLICE — center wave */}
        <G transform={`translate(${W*0.50}, ${waveY + 36})`} opacity="0.72">
          <Circle cx="0" cy="0" r="12" fill={LEM_Y} />
          <Circle cx="0" cy="0" r="9"  fill={LEM_L} />
          {[0,60,120,180,240,300].map((a, i) => {
            const r2 = (a * Math.PI) / 180;
            return <Path key={i} d={`M0 0 L${Math.cos(r2)*9} ${Math.sin(r2)*9}`} stroke="#C8A018" strokeWidth="0.9" opacity="0.65" />;
          })}
        </G>

        {/* STRAWS — two thin lines in wave */}
        <Path d={`M ${W*0.56} ${H} L ${W*0.55} ${waveY - 18}`} stroke={WAVE_D}  strokeWidth="1.6" strokeLinecap="round" />
        <Path d={`M ${W*0.59} ${H} L ${W*0.60} ${waveY - 18}`} stroke={STRAW_P} strokeWidth="1.6" strokeLinecap="round" />

      </Svg>
    </View>
  );
}

export function ThemeBackground() {
  const { themeVariant, themeName } = useTheme();
  if (themeVariant === "floral") return <FloralBackground />;
  if (themeVariant === "forest") return <ForestBackground />;
  if (themeName === "autumn")    return <AutumnBackground />;
  if (themeName === "summer")    return <SummerBackground />;
  if (themeName === "fruit")     return <FruitBackground />;
  if (themeName === "christmas") return <WinterBackground />;
  if (themeName === "ocean")     return <OceanBackground />;
  if (themeName === "default")   return <SpringBackground />;
  return null;
}

export function HeroCardAccent() {
  const { themeVariant } = useTheme();
  if (themeVariant === "floral") return <FloralCardAccent />;
  return null;
}
