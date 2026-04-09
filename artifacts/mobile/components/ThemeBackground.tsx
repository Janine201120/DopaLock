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

  const BR   = "#7B4A28"; // branch brown
  const LR   = "#C8541A"; // rust orange
  const LA   = "#D4890E"; // amber
  const LG   = "#E8A820"; // golden
  const LD   = "#A04020"; // dark rust
  const LT   = "#C4A060"; // tan/golden-tan (big oak leaf)
  const SUN  = "#F5C870";
  const SUNG = "#FAE0A0";
  const CLD  = "#F2E2CE"; // cloud peach
  const BRD  = "#A09080";
  const MUG  = "#EDE0C8"; // cream mug
  const MUGH = "#C8541A"; // heart rust
  const MUGR = "#C89868"; // mug rim/outline
  const B1   = "#C89060"; // book tan
  const B2   = "#D4A870";
  const B3   = "#A87848";
  const STM  = "#D8C0A0"; // steam
  const PMP  = "#E07828"; // pumpkin
  const PMPD = "#C06818"; // rib dark
  const PMPS = "#5A8030"; // stem green
  const ACN  = "#C88040"; // acorn nut
  const ACNH = "#7A4820"; // acorn hat
  const OLV  = "#8A9060"; // olive branch
  const BRY  = "#C8541A"; // berries
  const STK  = "#9A6038"; // vase stem
  const VSE  = "#D8C0A0"; // vase

  // Leaf helper: pointed ellipse
  const lp = leafPath;

  // Vein helper: line from base to tip of a leaf
  function vein(cx: number, cy: number, len: number, a: number): string {
    const rad = (a * Math.PI) / 180;
    return `M ${cx - Math.cos(rad)*len} ${cy - Math.sin(rad)*len} L ${cx + Math.cos(rad)*len} ${cy + Math.sin(rad)*len}`;
  }

  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: "none" }]}>
      <Svg width={W} height={H} style={StyleSheet.absoluteFill}>

        {/* Warm beige background tint */}
        <Rect x="0" y="0" width={W} height={H} fill="#FDF5E8" opacity="0.55" />

        {/* ── BRANCH top-left ── */}
        <G opacity="0.88">
          <Path d={`M -10 -10 Q 25 55 42 145`}      stroke={BR} strokeWidth="8" strokeLinecap="round" fill="none" />
          <Path d={`M 12 44 Q 56 20 92 30`}          stroke={BR} strokeWidth="4"   strokeLinecap="round" fill="none" />
          <Path d={`M 24 80 Q 62 60 84 72`}          stroke={BR} strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <Path d={`M 6 20 Q 44 2 72 14`}            stroke={BR} strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </G>

        {/* Leaves hanging from branch tips */}
        <G>
          <Path d={lp(88, 36, 14, 6,  98)} fill={LA} opacity="0.85" />
          <Path d={vein(88, 36, 14, 98)} stroke={LD} strokeWidth="0.8" fill="none" opacity="0.45" />
          <Path d={lp(68, 14, 12, 5,  78)} fill={LR} opacity="0.80" />
          <Path d={vein(68, 14, 12, 78)} stroke={LD} strokeWidth="0.8" fill="none" opacity="0.45" />
          <Path d={lp(58, 84, 13, 5.5,112)} fill={LG} opacity="0.78" />
          <Path d={vein(58, 84, 13, 112)} stroke={LD} strokeWidth="0.8" fill="none" opacity="0.40" />
          <Path d={lp(38,  8, 11, 4.5, 88)} fill={LD} opacity="0.72" />
        </G>

        {/* ── SUN + CLOUDS top-right ── */}
        <Circle cx={W*0.80} cy={50} r={38} fill={SUNG} opacity="0.45" />
        <Circle cx={W*0.80} cy={50} r={26} fill={SUN}  opacity="0.70" />
        <G opacity="0.65">
          <Circle cx={W*0.62} cy={72} r={20} fill={CLD} />
          <Circle cx={W*0.72} cy={60} r={26} fill={CLD} />
          <Circle cx={W*0.84} cy={74} r={20} fill={CLD} />
          <Circle cx={W*0.93} cy={65} r={16} fill={CLD} />
        </G>

        {/* Birds near sun */}
        <Path d={`M${W*0.50} 28 Q${W*0.515} 21 ${W*0.53} 28`} stroke={BRD} strokeWidth="1.3" fill="none" strokeLinecap="round" opacity="0.44" />
        <Path d={`M${W*0.55} 20 Q${W*0.565} 13 ${W*0.58} 20`} stroke={BRD} strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.36" />
        <Path d={`M${W*0.60} 27 Q${W*0.615} 20 ${W*0.63} 27`} stroke={BRD} strokeWidth="1.0" fill="none" strokeLinecap="round" opacity="0.28" />

        {/* ── SCATTERED FALLING LEAVES (12 leaves across screen) ── */}
        {/* Upper section */}
        <Path d={lp(W*0.32,  52, 12, 5,   28)} fill={LA} opacity="0.58" />
        <Path d={lp(W*0.50,  32,  9, 3.8,-58)} fill={LR} opacity="0.52" />
        <Path d={lp(W*0.72, 148, 13, 5.5, 52)} fill={LA} opacity="0.55" />
        {/* Mid section */}
        <Path d={lp( 18, H*0.40, 14, 6,  -18)} fill={LG} opacity="0.62" />
        <Path d={lp(W*0.88, H*0.43, 11, 4.5, 66)} fill={LD} opacity="0.52" />
        <Path d={lp(W*0.55, H*0.52, 10, 4,  -42)} fill={LR} opacity="0.48" />
        {/* Lower section */}
        <Path d={lp( 14, H*0.60, 10, 4,   82)} fill={LA} opacity="0.48" />
        <Path d={lp(W*0.62, H*0.62, 12, 5, -35)} fill={LD} opacity="0.50" />
        <Path d={lp(W*0.38, H*0.70, 11, 4.5, 16)} fill={LR} opacity="0.45" />
        <Path d={lp(W*0.80, H*0.72, 13, 5.5,-22)} fill={LG} opacity="0.52" />
        <Path d={lp(W*0.18, H*0.78, 10, 4, 105)} fill={LD} opacity="0.45" />
        <Path d={lp(W*0.88, H*0.84, 11, 4.5,-10)} fill={LR} opacity="0.48" />

        {/* ── LARGE OAK-ISH LEAF — left side, mid-screen ── */}
        <G transform={`translate(28, ${H * 0.40})`} opacity="0.72">
          <Path d="M 0 -32 C 12 -24 20 -14 16 -4 C 26 -8 28 0 20 6 C 26 10 22 20 12 22 Q 6 28 0 30 Q -6 28 -12 22 C -22 20 -26 10 -20 6 C -28 0 -26 -8 -16 -4 C -20 -14 -12 -24 0 -32 Z"
            fill={LT} />
          <Path d="M 0 -32 L 0 30" stroke={LD} strokeWidth="1" fill="none" opacity="0.38" />
          <Path d="M 0 8 L 14 -4"   stroke={LD} strokeWidth="0.8" fill="none" opacity="0.32" />
          <Path d="M 0 8 L -14 -4"  stroke={LD} strokeWidth="0.8" fill="none" opacity="0.32" />
        </G>

        {/* ── MUG + BOOKS — right side, by progress card ── */}
        <G transform={`translate(${W - 28}, ${H * 0.33})`} opacity="0.80">
          {/* Book stack — 2 books */}
          <Rect x="-54" y="50" width="62" height="9"  rx="2" fill={B1} />
          <Rect x="-56" y="39" width="64" height="12" rx="2" fill={B2} />
          <Rect x="-52" y="28" width="58" height="12" rx="2" fill={B3} />
          {/* Mug body */}
          <Path d="M -36 28 L -34 -28 L 14 -28 L 16 28 Q -10 33 -36 28 Z" fill={MUG} />
          <Path d="M -36 28 L -34 -28 L 14 -28 L 16 28 Q -10 33 -36 28 Z" stroke={MUGR} strokeWidth="1.5" fill="none" opacity="0.55" />
          {/* Mug rim top */}
          <Ellipse cx="-10" cy="-28" rx="25" ry="5" fill={MUG} />
          <Ellipse cx="-10" cy="-28" rx="25" ry="5" stroke={MUGR} strokeWidth="1.2" fill="none" opacity="0.55" />
          {/* Handle */}
          <Path d="M 14 -18 Q 30 -18 30 -4 Q 30 10 14 10" stroke={MUGR} strokeWidth="5" fill="none" strokeLinecap="round" />
          {/* Heart */}
          <Path d="M -13 -8 Q -13 -15 -7 -15 Q -4 -15 -4 -11 Q -4 -15 2 -15 Q 8 -15 8 -8 Q 8 -2 -4 6 Q -16 -2 -13 -8 Z" fill={MUGH} opacity="0.80" />
          {/* Steam */}
          <Path d="M -18 -30 Q -15 -40 -18 -50" stroke={STM} strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.60" />
          <Path d="M  -7 -32 Q  -4 -42  -7 -52" stroke={STM} strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.52" />
          <Path d="M   4 -30 Q   7 -40   4 -50" stroke={STM} strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.44" />
        </G>

        {/* ── VASE + BERRY BRANCHES — bottom-left ── */}
        <G transform={`translate(28, ${H * 0.68})`} opacity="0.72">
          <Path d="M -12 62 Q -16 32 -9 4 Q 0 -4 9 4 Q 16 32 12 62 Z" fill={VSE} />
          <Path d="M -13 56 Q 0 63 13 56" stroke="#C0A080" strokeWidth="1.2" fill="none" />
          <Path d="M 0 4 Q -9 -18 -16 -40" stroke={STK} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <Path d="M 0 4 Q 1 -24 2 -44"    stroke={STK} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <Path d="M 0 4 Q 10 -18 18 -36"  stroke={STK} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <Circle cx="-16" cy="-40" r="5" fill={BRY} />
          <Circle cx="-11" cy="-46" r="4" fill={BRY} />
          <Circle cx="-19" cy="-48" r="3.5" fill={BRY} />
          <Circle cx=" 2"  cy="-44" r="5" fill={BRY} />
          <Circle cx="-2"  cy="-50" r="4" fill={BRY} />
          <Circle cx="18"  cy="-36" r="5" fill={BRY} />
          <Circle cx="22"  cy="-42" r="3.5" fill={BRY} />
        </G>

        {/* ── PUMPKIN — bottom-left ── */}
        <G transform={`translate(92, ${H * 0.76})`} opacity="0.75">
          {/* 3 overlapping lobes = pumpkin shape */}
          <Ellipse cx="-14" cy=" 2" rx="20" ry="25" fill={PMP} />
          <Ellipse cx="  0" cy=" 0" rx="22" ry="27" fill={PMP} />
          <Ellipse cx=" 14" cy=" 2" rx="20" ry="25" fill={PMP} />
          {/* Rib lines */}
          <Path d="M -14 -22 Q -20  0 -14 26" stroke={PMPD} strokeWidth="1.8" fill="none" opacity="0.60" />
          <Path d="M   0 -26 Q  -6  0   0 30"  stroke={PMPD} strokeWidth="1.8" fill="none" opacity="0.60" />
          <Path d="M  14 -22 Q  20  0  14 26"  stroke={PMPD} strokeWidth="1.8" fill="none" opacity="0.60" />
          {/* Stem */}
          <Path d="M 0 -26 Q 5 -36 3 -46" stroke={PMPS} strokeWidth="4.5" strokeLinecap="round" fill="none" />
          {/* Tiny leaf on stem */}
          <Path d={lp(7, -38, 8, 3, -35)} fill={PMPS} opacity="0.75" />
        </G>

        {/* ── KNIT HINT — bottom-left corner ── */}
        <G transform={`translate(0, ${H * 0.84})`} opacity="0.28">
          {[0,8,16,24,32].map((dy, i) => (
            <Path key={i}
              d={`M 0 ${dy} Q 18 ${dy-8} 36 ${dy} Q 54 ${dy+8} 72 ${dy} Q 90 ${dy-8} 108 ${dy}`}
              stroke="#C4A070" strokeWidth="2" fill="none" strokeLinecap="round" />
          ))}
        </G>

        {/* ── ACORN — bottom center ── */}
        <G transform={`translate(${W * 0.46}, ${H * 0.83})`} opacity="0.68">
          <Ellipse cx="0" cy="9" rx="12" ry="12" fill={ACN} />
          <Path d="M -12 5 Q 0 -2 12 5 Q 12 -14 0 -18 Q -12 -14 -12 5 Z" fill={ACNH} />
          <Path d="M 0 -18 Q 2 -27 1 -34" stroke={BR} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </G>

        {/* ── SAGE BRANCH — lower-right ── */}
        <G transform={`translate(${W * 0.73}, ${H * 0.63})`} opacity="0.58">
          <Path d="M 6 52 Q 2 18 12 -22" stroke={OLV} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <Path d={lp( 6, 38, 10, 4,  42)} fill={OLV} />
          <Path d={lp( 8, 24, 10, 4,  50)} fill={OLV} />
          <Path d={lp(10,  9, 10, 4,  44)} fill={OLV} />
          <Path d={lp(11, -5, 10, 4,  52)} fill={OLV} />
          <Path d={lp( 7, 31,  9, 3.5,32)} fill={OLV} />
        </G>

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
  if (themeName === "autumn") return <AutumnBackground />;
  if (themeName === "summer") return <SummerBackground />;
  return null;
}

export function HeroCardAccent() {
  const { themeVariant } = useTheme();
  if (themeVariant === "floral") return <FloralCardAccent />;
  return null;
}
