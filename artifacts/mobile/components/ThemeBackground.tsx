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

  // Harvest moon night palette — completely new design
  const MN  = "#F5D880"; // harvest moon gold
  const MNG = "#FAE8A0"; // moon outer glow
  const BR  = "#2E1206"; // gnarled tree bark
  const MR  = "#C83818"; // maple red
  const MO  = "#D86018"; // maple orange
  const MY  = "#D8A010"; // maple golden
  const MBR = "#8A2808"; // maple dark
  const CRW = "#1A0604"; // crow silhouette
  const FRE = "#E05818"; // campfire red
  const FRO = "#F0A028"; // campfire orange
  const FRY = "#F8D040"; // campfire yellow
  const GRD = "#5A2A10"; // log dark
  const HGR = "#6A3518"; // hedgehog face
  const LFP = "#C87840"; // ground / leaf pile

  function mapleLeaf(cx: number, cy: number, r: number, angleDeg: number): string {
    const rad = (angleDeg * Math.PI) / 180;
    const co = Math.cos(rad); const si = Math.sin(rad);
    const rot = (x: number, y: number) =>
      `${cx + (x * co - y * si) * r} ${cy + (x * si + y * co) * r}`;
    const pts = [
      [0,-1],[0.12,-0.68],[0.30,-0.78],[0.22,-0.52],
      [0.62,-0.22],[0.44,0.05],[0.58,0.28],[0.28,0.22],
      [0.12,0.62],[0,0.42],[-0.12,0.62],[-0.28,0.22],
      [-0.58,0.28],[-0.44,0.05],[-0.62,-0.22],[-0.22,-0.52],
      [-0.30,-0.78],[-0.12,-0.68],
    ].map(([x,y]) => rot(x,y));
    return `M ${pts.join(' L ')} Z`;
  }

  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: "none" }]}>
      <Svg width={W} height={H} style={StyleSheet.absoluteFill}>

        {/* Warm amber tint */}
        <Rect x="0" y="0" width={W} height={H} fill="#F4D8A0" opacity="0.42" />

        {/* ── HARVEST MOON — upper-right ── */}
        <Circle cx={W*0.78} cy={78} r={80}  fill={MNG} opacity="0.16" />
        <Circle cx={W*0.78} cy={78} r={55}  fill={MNG} opacity="0.20" />
        <Circle cx={W*0.78} cy={78} r={38}  fill={MN}  opacity="0.88" />
        <Ellipse cx={W*0.78-12} cy={68} rx="9" ry="6" fill="#E8C060" opacity="0.32" />
        <Ellipse cx={W*0.78+10} cy={92} rx="7" ry="4" fill="#E8C060" opacity="0.25" />
        {/* Wispy cloud across moon */}
        <Path d={`M ${W*0.50} 70 Q ${W*0.62} 58 ${W*0.74} 70 Q ${W*0.84} 78 ${W*0.96} 66`}
          stroke="#E8E0C0" strokeWidth="12" fill="none" opacity="0.20" strokeLinecap="round" />

        {/* ── GNARLED TREE — right side silhouette ── */}
        <G opacity="0.80">
          <Path d={`M ${W} ${H} Q ${W-18} ${H*0.75} ${W-28} ${H*0.48} Q ${W-22} ${H*0.28} ${W-32} 110`}
            stroke={BR} strokeWidth="20" fill="none" strokeLinecap="round" />
          <Path d={`M ${W-28} ${H*0.48} Q ${W-58} ${H*0.38} ${W-80} ${H*0.25}`}
            stroke={BR} strokeWidth="11" fill="none" strokeLinecap="round" />
          <Path d={`M ${W-30} ${H*0.40} Q ${W-8}  ${H*0.30} ${W+8}  ${H*0.20}`}
            stroke={BR} strokeWidth="9"  fill="none" strokeLinecap="round" />
          <Path d={`M ${W-32} 110 Q ${W-52} 62 ${W-62} 22`}
            stroke={BR} strokeWidth="8"  fill="none" strokeLinecap="round" />
          <Path d={`M ${W-62} 22 Q ${W-80} 8 ${W-95} 0`}
            stroke={BR} strokeWidth="5"  fill="none" strokeLinecap="round" />
          <Path d={`M ${W-62} 22 Q ${W-46} 8 ${W-38} -2`}
            stroke={BR} strokeWidth="4"  fill="none" strokeLinecap="round" />
          <Path d={`M ${W-80} ${H*0.25} Q ${W-105} ${H*0.15} ${W-116} ${H*0.08}`}
            stroke={BR} strokeWidth="5.5" fill="none" strokeLinecap="round" />
          <Path d={`M ${W-80} ${H*0.25} Q ${W-62} ${H*0.16} ${W-56} ${H*0.06}`}
            stroke={BR} strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <Path d={`M ${W-116} ${H*0.08} Q ${W-130} ${H*0.02} ${W-136} -4`}
            stroke={BR} strokeWidth="3"   fill="none" strokeLinecap="round" />
          <Path d={`M ${W-116} ${H*0.08} Q ${W-103} ${H*0.02} ${W-96} -4`}
            stroke={BR} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <Path d={`M ${W-28} ${H*0.72} Q ${W-52} ${H*0.66} ${W-68} ${H*0.58}`}
            stroke={BR} strokeWidth="7"   fill="none" strokeLinecap="round" />
          <Path d={`M ${W-68} ${H*0.58} Q ${W-88} ${H*0.51} ${W-98} ${H*0.44}`}
            stroke={BR} strokeWidth="4.5" fill="none" strokeLinecap="round" />
        </G>

        {/* ── MAPLE LEAVES — drifting all over ── */}
        <Path d={mapleLeaf(W*0.08, H*0.07, 18,  20)} fill={MR} opacity="0.70" />
        <Path d={mapleLeaf(W*0.28, H*0.05, 14, -35)} fill={MO} opacity="0.62" />
        <Path d={mapleLeaf(W*0.50, H*0.13, 16,  55)} fill={MY} opacity="0.58" />
        <Path d={mapleLeaf(W*0.15, H*0.30, 20,  42)} fill={MO} opacity="0.65" />
        <Path d={mapleLeaf(W*0.38, H*0.28, 15, -15)} fill={MY} opacity="0.55" />
        <Path d={mapleLeaf(W*0.60, H*0.36, 13, -22)} fill={MR} opacity="0.52" />
        <Path d={mapleLeaf(W*0.05, H*0.55, 16,  80)} fill={MBR} opacity="0.52" />
        <Path d={mapleLeaf(W*0.26, H*0.52, 12, -48)} fill={MR} opacity="0.60" />
        <Path d={mapleLeaf(W*0.48, H*0.58, 17,  28)} fill={MO} opacity="0.55" />
        <Path d={mapleLeaf(W*0.35, H*0.44, 11, -65)} fill={MY} opacity="0.50" />
        <Path d={mapleLeaf(W*0.55, H*0.48, 13,  38)} fill={MO} opacity="0.45" />
        <Path d={mapleLeaf(W*0.18, H*0.74, 14,  62)} fill={MY} opacity="0.52" />
        <Path d={mapleLeaf(W*0.42, H*0.78, 18, -30)} fill={MR} opacity="0.62" />
        <Path d={mapleLeaf(W*0.62, H*0.20, 13,  18)} fill={MBR} opacity="0.48" />

        {/* ── FLYING CROWS — across mid-sky ── */}
        {([[W*0.22,H*0.16],[W*0.36,H*0.11],[W*0.50,H*0.17],[W*0.62,H*0.12]] as [number,number][]).map(([cx,cy],i)=>(
          <G key={i} opacity={[0.70,0.60,0.55,0.48][i]}>
            <Ellipse cx={cx} cy={cy} rx="4" ry="2.5" fill={CRW} />
            <Path d={`M ${cx} ${cy} Q ${cx+11} ${cy-7} ${cx+20} ${cy}`}   stroke={CRW} strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <Path d={`M ${cx} ${cy} Q ${cx-11} ${cy-7} ${cx-20} ${cy}`}   stroke={CRW} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </G>
        ))}

        {/* ── GROUND / LEAF PILE — bottom ── */}
        <Path d={`M 0 ${H*0.88} Q ${W*0.30} ${H*0.82} ${W*0.60} ${H*0.88} Q ${W*0.80} ${H*0.93} ${W} ${H*0.88} L ${W} ${H} L 0 ${H} Z`}
          fill={LFP} opacity="0.32" />
        {[W*0.08,W*0.18,W*0.28,W*0.40,W*0.52].map((lx,i)=>(
          <Path key={i} d={mapleLeaf(lx, H*0.91+i*1.5, 11+i*1.5, i*26-32)} fill={[MR,MO,MY,MBR,MO][i]} opacity={0.55+i*0.04} />
        ))}

        {/* ── CAMPFIRE — bottom-left ── */}
        <G transform={`translate(58, ${H * 0.87})`} opacity="0.82">
          <Path d="M -20 8 Q 0 2 20 8"  stroke={GRD} strokeWidth="9" fill="none" strokeLinecap="round" />
          <Path d="M -14 12 Q 0 7 14 12" stroke={GRD} strokeWidth="9" fill="none" strokeLinecap="round" />
          <Path d="M 0 8 Q -8 -8 -4 -24 Q 0 -32 4 -24 Q 8 -8 0 8 Z"   fill={FRE} opacity="0.92" />
          <Path d="M 0 8 Q -5 -4 -2 -16 Q 0 -22 2 -16 Q 5 -4 0 8 Z"   fill={FRO} opacity="0.90" />
          <Path d="M 0 8 Q -2 -1 0 -12 Q 2 -1 0 8 Z"                   fill={FRY} />
          <Ellipse cx="0" cy="-12" rx="18" ry="12" fill={FRO} opacity="0.12" />
          <Circle cx="-9"  cy="-30" r="1.5" fill={FRY} opacity="0.70" />
          <Circle cx=" 11" cy="-26" r="1.5" fill={FRO} opacity="0.65" />
          <Circle cx="-3"  cy="-36" r="1.2" fill={FRY} opacity="0.58" />
        </G>

        {/* ── HEDGEHOG — bottom-right ── */}
        <G transform={`translate(${W - 46}, ${H * 0.90})`} opacity="0.76">
          <Ellipse cx="0" cy="0" rx="22" ry="14" fill="#8A5028" />
          {[[-14,-12,-40],[-8,-15,-55],[0,-15,-90],[8,-15,-125],[14,-12,-140],
            [-18,-5,-22],[18,-5,-158],[-20,3,-8],[20,3,-172]].map(([sx,sy,sa],i)=>(
            <Path key={i} d={`M ${sx} ${sy} L ${sx+Math.cos((sa*Math.PI)/180)*7} ${sy+Math.sin((sa*Math.PI)/180)*7}`}
              stroke="#A07840" strokeWidth="1.6" strokeLinecap="round" opacity="0.78" />
          ))}
          <Ellipse cx="16" cy="4"  rx="10" ry="9"   fill={HGR} />
          <Ellipse cx="23" cy="6"  rx="3.5" ry="2.5" fill="#2E1206" />
          <Circle  cx="18" cy="0"  r="2.5"  fill="#2E1206" />
          <Circle  cx="18.8" cy="-0.8" r="0.8" fill="white" opacity="0.72" />
          <Path d="M 4 12 L 0 18"   stroke={HGR} strokeWidth="4" strokeLinecap="round" />
          <Path d="M 12 12 L 10 18" stroke={HGR} strokeWidth="4" strokeLinecap="round" />
        </G>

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

        {/* ── GRAPE CLUSTER — upper area ── */}
        <G transform={`translate(${W*0.74}, 40)`} opacity="0.72">
          {[[-8,0],[8,0],[0,14],[-16,14],[16,14],[-8,28],[8,28],[0,42]].map(([dx,dy],i)=>(
            <G key={i}>
              <Circle cx={dx} cy={dy} r="9" fill="#7040C0" />
              <Circle cx={dx-3} cy={dy-3} r="3" fill="#A060E0" opacity="0.45" />
            </G>
          ))}
          <Path d="M 0 -8 Q 4 -18 2 -26" stroke={GN} strokeWidth="2" fill="none" strokeLinecap="round" />
          <Path d={leafPath(4, -22, 7, 3, -38)} fill={GN} opacity="0.80" />
        </G>

        {/* ── MANGO — left mid ── */}
        <G transform={`translate(${W*0.08}, ${H*0.30})`} opacity="0.72">
          <Path d="M 0 -22 Q 24 -22 28 0 Q 28 22 14 30 Q 0 34 -10 22 Q -18 8 0 -22 Z" fill="#F5A020" />
          <Path d="M 0 -22 Q 10 -10 14 30" stroke="#D07010" strokeWidth="1.2" fill="none" opacity="0.50" />
          <Path d={leafPath(-2, -24, 10, 3.5, -70)} fill={GN} opacity="0.85" />
        </G>

        {/* ── LEMON — center ── */}
        <G transform={`translate(${W*0.52}, ${H*0.44})`} opacity="0.65">
          <Ellipse cx="0" cy="0" rx="14" ry="11" fill="#F8E040" />
          <Ellipse cx="0" cy="0" rx="11" ry="8"  fill="#FBF080" />
          {[0,60,120,180,240,300].map((a,i)=>{const rd=(a*Math.PI)/180;return <Path key={i} d={`M0 0 L${Math.cos(rd)*11} ${Math.sin(rd)*8}`} stroke="#C8A018" strokeWidth="0.8" opacity="0.55" />;}) }
          <Ellipse cx="-12" cy="0" rx="2.5" ry="3" fill="#F8E040" opacity="0.80" />
          <Ellipse cx=" 12" cy="0" rx="2.5" ry="3" fill="#F8E040" opacity="0.80" />
        </G>

        {/* ── RASPBERRIES — lower center ── */}
        {[[W*0.36,H*0.62],[W*0.42,H*0.60],[W*0.39,H*0.68],[W*0.46,H*0.65],[W*0.33,H*0.66]].map(([rx,ry],i)=>(
          <G key={i} opacity={0.65+i*0.04}>
            <Circle cx={rx} cy={ry} r="7" fill="#D04080" />
            {[0,60,120,180,240,300].map((a,j)=>{const rd=(a*Math.PI)/180;return <Circle key={j} cx={rx+Math.cos(rd)*4} cy={ry+Math.sin(rd)*4} r="3" fill="#E06090" opacity="0.70" />;}) }
            <Circle cx={rx} cy={ry} r="2" fill="#E06090" opacity="0.80" />
          </G>
        ))}

        {/* ── PEACH — right mid ── */}
        <G transform={`translate(${W*0.84}, ${H*0.55})`} opacity="0.70">
          <Circle cx="0" cy="0" r="16" fill="#F8A068" />
          <Circle cx="0" cy="0" r="13" fill="#FAB880" opacity="0.65" />
          <Path d="M 0 -16 Q 1 -24 0 -30" stroke={GN} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <Path d={leafPath(2, -24, 8, 3.2, -50)} fill={GN} opacity="0.78" />
          <Path d="M -2 -14 Q -1 0 -2 14" stroke="#D07848" strokeWidth="1" fill="none" opacity="0.40" />
        </G>

        {/* ── DRAGONFRUIT HALF — bottom ── */}
        <G transform={`translate(${W*0.72}, ${H*0.78})`} opacity="0.72">
          <Ellipse cx="0" cy="0" rx="20" ry="16" fill="#E840A0" />
          <Ellipse cx="0" cy="0" rx="17" ry="13" fill="#F8F0F8" />
          {[0,45,90,135,180,225,270,315].map((a,i)=>{
            const rd=(a*Math.PI)/180;
            return <Ellipse key={i} cx={Math.cos(rd)*11} cy={Math.sin(rd)*9} rx="2" ry="2.5"
              fill="#2A1A2A" opacity="0.55" transform={`rotate(${a} ${Math.cos(rd)*11} ${Math.sin(rd)*9})`} />;
          })}
          {/* Spiky leaf edge */}
          {[-15,-8,0,8,15].map((dx,i)=>(
            <Path key={i} d={`M ${dx} -16 Q ${dx} -24 ${dx+2} -22`} stroke="#50A828" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.72" />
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

// ─────────────────────────────────────────────────────────────────
// SPACE — stars, planets, astronaut, constellations, shooting star
// ─────────────────────────────────────────────────────────────────
function SpaceBackground() {
  const W = width; const H = height;

  const starData: [number,number,number,number][] = [
    [W*0.05,H*0.03,1.5,0.80],[W*0.18,H*0.02,1.2,0.65],[W*0.32,H*0.06,1.8,0.90],
    [W*0.45,H*0.03,1.4,0.72],[W*0.62,H*0.07,1.6,0.85],[W*0.75,H*0.04,1.3,0.60],
    [W*0.88,H*0.09,1.5,0.78],[W*0.10,H*0.14,1.2,0.55],[W*0.28,H*0.18,2.0,0.88],
    [W*0.52,H*0.15,1.4,0.70],[W*0.70,H*0.20,1.8,0.82],[W*0.92,H*0.22,1.3,0.58],
    [W*0.15,H*0.30,1.6,0.75],[W*0.38,H*0.28,1.2,0.65],[W*0.60,H*0.32,1.5,0.80],
    [W*0.80,H*0.35,2.2,0.92],[W*0.08,H*0.44,1.4,0.62],[W*0.25,H*0.50,1.6,0.85],
    [W*0.48,H*0.48,1.2,0.58],[W*0.72,H*0.52,1.8,0.78],[W*0.95,H*0.48,1.3,0.68],
    [W*0.12,H*0.60,2.0,0.90],[W*0.35,H*0.65,1.4,0.72],[W*0.58,H*0.62,1.6,0.82],
    [W*0.78,H*0.68,1.2,0.55],[W*0.22,H*0.76,1.5,0.75],[W*0.45,H*0.78,1.8,0.88],
    [W*0.65,H*0.80,1.3,0.65],[W*0.88,H*0.76,1.6,0.80],[W*0.05,H*0.86,1.4,0.58],
    [W*0.30,H*0.88,2.0,0.70],[W*0.55,H*0.90,1.2,0.75],[W*0.75,H*0.92,1.5,0.60],
    [W*0.22,H*0.10,1.0,0.55],[W*0.40,H*0.12,1.3,0.68],[W*0.58,H*0.25,1.1,0.72],
    [W*0.84,H*0.16,1.4,0.80],[W*0.03,H*0.22,1.2,0.60],[W*0.68,H*0.42,1.0,0.50],
    [W*0.90,H*0.38,1.5,0.82],[W*0.18,H*0.56,1.1,0.58],[W*0.50,H*0.58,1.3,0.75],
    [W*0.83,H*0.60,1.0,0.52],[W*0.42,H*0.74,1.2,0.68],[W*0.62,H*0.72,1.4,0.78],
    [W*0.14,H*0.82,1.0,0.55],[W*0.82,H*0.84,1.2,0.70],[W*0.96,H*0.62,1.5,0.65],
  ];

  const conPts: [number,number][] = [
    [W*0.30,H*0.10],[W*0.38,H*0.07],[W*0.46,H*0.12],
    [W*0.44,H*0.20],[W*0.36,H*0.23],[W*0.28,H*0.18],
  ];

  const sparkles: [number,number,number][] = [
    [W*0.28,H*0.06,8],[W*0.82,H*0.35,7],[W*0.10,H*0.65,6],[W*0.62,H*0.90,7],
  ];

  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: "none" }]}>
      <Svg width={W} height={H} style={StyleSheet.absoluteFill}>

        {/* Deep space overlay */}
        <Rect x="0" y="0" width={W} height={H} fill="#060212" opacity="0.62" />

        {/* Nebula glows */}
        <Ellipse cx={W*0.35} cy={H*0.25} rx={W*0.42} ry={H*0.18} fill="#3018A8" opacity="0.07" />
        <Ellipse cx={W*0.72} cy={H*0.65} rx={W*0.38} ry={H*0.22} fill="#580890" opacity="0.06" />
        <Ellipse cx={W*0.20} cy={H*0.70} rx={W*0.28} ry={H*0.16} fill="#1838B0" opacity="0.05" />

        {/* Stars */}
        {starData.map(([sx,sy,sr,op],i) => (
          <Circle key={i} cx={sx} cy={sy} r={sr} fill="#FFFFFF" opacity={op} />
        ))}

        {/* 4-pointed star sparkles */}
        {sparkles.map(([sx,sy,sr],i) => (
          <G key={i} opacity={[0.80,0.65,0.55,0.72][i]}>
            <Path d={`M ${sx} ${sy-sr} L ${sx} ${sy+sr} M ${sx-sr} ${sy} L ${sx+sr} ${sy}`}
              stroke="#FFFFFF" strokeWidth="0.9" strokeLinecap="round" />
            <Path d={`M ${sx-sr*0.65} ${sy-sr*0.65} L ${sx+sr*0.65} ${sy+sr*0.65} M ${sx+sr*0.65} ${sy-sr*0.65} L ${sx-sr*0.65} ${sy+sr*0.65}`}
              stroke="#FFFFFF" strokeWidth="0.6" strokeLinecap="round" opacity="0.55" />
            <Circle cx={sx} cy={sy} r="1.5" fill="#FFFFFF" />
          </G>
        ))}

        {/* Large planet / moon — top-right half off screen */}
        <Circle cx={W+18} cy={-18} r={92}  fill="#181030" opacity="0.90" />
        <Circle cx={W+18} cy={-18} r={90}  fill="#221848" opacity="0.65" />
        <Path d={`M ${W-64} 38 Q ${W-32} 18 ${W+12} 40`} stroke="#40308A" strokeWidth="14" fill="none" opacity="0.32" />
        <Path d={`M ${W-76} 50 Q ${W-40} 28 ${W+12} 52`} stroke="#30206A" strokeWidth="9"  fill="none" opacity="0.24" />

        {/* Saturn — upper area */}
        <G transform={`translate(${W*0.24}, 92)`} opacity="0.75">
          <Ellipse cx="0" cy="0" rx="52" ry="16" fill="none" stroke="#5040B0" strokeWidth="2.8" opacity="0.68" />
          <Ellipse cx="0" cy="0" rx="42" ry="12" fill="none" stroke="#7060C8" strokeWidth="1.6" opacity="0.52" />
          <Circle  cx="0" cy="0" r="22" fill="#221848" />
          <Circle  cx="0" cy="0" r="21" fill="#2E2058" />
          <Ellipse cx="-7" cy="-5" rx="7" ry="5" fill="#4A3878" opacity="0.48" />
          <Ellipse cx=" 8" cy=" 4" rx="5" ry="3" fill="#382868" opacity="0.38" />
        </G>

        {/* Small planets */}
        <G opacity="0.62">
          <Circle cx={W*0.78} cy={H*0.58} r="13" fill="#221838" />
          <Circle cx={W*0.78} cy={H*0.58} r="12" fill="#2E2050" />
          <Ellipse cx={W*0.78-3} cy={H*0.58-4} rx="5" ry="3" fill="#4840A0" opacity="0.42" />
        </G>
        <G opacity="0.50">
          <Circle cx={W*0.08} cy={H*0.40} r="9" fill="#160820" />
          <Circle cx={W*0.08} cy={H*0.40} r="8.5" fill="#221840" />
        </G>

        {/* Shooting star */}
        <G opacity="0.75">
          <Path d={`M ${W*0.55} ${H*0.07} L ${W*0.73} ${H*0.01}`}
            stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          <Path d={`M ${W*0.55} ${H*0.07} L ${W*0.70} ${H*0.025}`}
            stroke="#C0A8FF" strokeWidth="4" strokeLinecap="round" opacity="0.28" />
        </G>

        {/* Constellation */}
        <G opacity="0.40">
          {conPts.map(([sx,sy],i)=>
            i < conPts.length-1
              ? <Path key={i} d={`M ${sx} ${sy} L ${conPts[i+1][0]} ${conPts[i+1][1]}`}
                  stroke="#A090D0" strokeWidth="0.7" strokeLinecap="round" />
              : null
          )}
          <Path d={`M ${conPts[conPts.length-1][0]} ${conPts[conPts.length-1][1]} L ${conPts[0][0]} ${conPts[0][1]}`}
            stroke="#A090D0" strokeWidth="0.7" strokeLinecap="round" />
          {conPts.map(([sx,sy],i)=>(
            <Circle key={i} cx={sx} cy={sy} r="2.2" fill="#D0C8FF" />
          ))}
        </G>

        {/* Astronaut — right side floating */}
        <G transform={`translate(${W - 26}, ${H * 0.42})`} opacity="0.74">
          {/* Tether */}
          <Path d="M -14 0 Q -32 -16 -50 -30" stroke="#6050A8" strokeWidth="1.4" fill="none" strokeLinecap="round" opacity="0.58" />
          {/* Legs */}
          <Path d="M -7  14 Q -11 22 -9  30" stroke="#221848" strokeWidth="9" fill="none" strokeLinecap="round" />
          <Path d="M  7  14 Q  11 22  9  30" stroke="#221848" strokeWidth="9" fill="none" strokeLinecap="round" />
          {/* Arms */}
          <Path d="M -14 -6 Q -24 0 -26 10" stroke="#221848" strokeWidth="9" fill="none" strokeLinecap="round" />
          <Path d="M  14 -6 Q  24 0  26 10" stroke="#221848" strokeWidth="9" fill="none" strokeLinecap="round" />
          {/* Body */}
          <Ellipse cx="0" cy="4" rx="15" ry="18" fill="#1E1040" />
          <Ellipse cx="0" cy="4" rx="14" ry="17" fill="#2A1850" />
          {/* Backpack */}
          <Rect x="-6" y="-8" width="12" height="14" rx="3" fill="#18103A" />
          {/* Helmet ring */}
          <Ellipse cx="0" cy="-20" rx="17" ry="18" fill="none" stroke="#5040B0" strokeWidth="1.8" opacity="0.72" />
          {/* Helmet */}
          <Ellipse cx="0" cy="-20" rx="16" ry="17" fill="#1E1040" />
          <Ellipse cx="0" cy="-20" rx="15" ry="16" fill="#2A1848" />
          {/* Visor */}
          <Ellipse cx="0" cy="-20" rx="11" ry="11" fill="#7060D0" opacity="0.42" />
          <Path d="M -9 -24 Q 0 -28 9 -24" stroke="#C0A8FF" strokeWidth="0.9" fill="none" opacity="0.68" />
          {/* Chest badge */}
          <Path d={starPath(0, 4, 4, 1.8)} fill="#8060D0" opacity="0.68" />
          {/* Gloves */}
          <Circle cx="-26" cy="10" r="4" fill="#221848" />
          <Circle cx=" 26" cy="10" r="4" fill="#221848" />
        </G>

        {/* Cosmic dust bottom */}
        <Path d={`M 0 ${H} Q ${W*0.28} ${H*0.93} ${W*0.55} ${H} Q ${W*0.78} ${H*1.04} ${W} ${H*0.95} L ${W} ${H} L 0 ${H} Z`}
          fill="#221848" opacity="0.32" />

      </Svg>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────
// SUMMER — flamingo, hibiscus, ice cream, rainbow, sea turtle
// ─────────────────────────────────────────────────────────────────
function SummerBackground() {
  const W = width; const H = height;

  // Tropical flamingo garden — completely new design
  const SUN = "#F8C820"; const SNR = "#FAE880";
  const FLM = "#F090A8"; const FLD = "#D85878"; const FLN = "#E08040";
  const LVG = "#4A9028"; const LVD = "#386020";
  const HIB = "#E84068"; const HIY = "#F8E040";
  const IC1 = "#F8A0B8"; const IC2 = "#90C8F0"; const IC3 = "#F8E080";
  const WAV = "#A8D8F0"; const SND = "#F0D890"; const TUR = "#48A888";
  const WM  = "#E85858"; const RBW = ["#E84040","#F08030","#F8D040","#50C040","#4080E8","#9040C8"];
  const waveY = H * 0.79;

  function hibiscus(cx: number, cy: number, r: number) {
    return (
      <G transform={`translate(${cx}, ${cy})`}>
        {[0,72,144,216,288].map((a,i) => {
          const rd = (a * Math.PI) / 180;
          return <Ellipse key={i}
            cx={Math.cos(rd)*r*0.55} cy={Math.sin(rd)*r*0.55}
            rx={r*0.42} ry={r*0.65} fill={HIB} opacity="0.82"
            transform={`rotate(${a+90} ${Math.cos(rd)*r*0.55} ${Math.sin(rd)*r*0.55})`} />;
        })}
        <Circle cx="0" cy="0" r={r*0.25} fill={HIY} />
        <Path d={`M 0 ${-r*0.2} L 0 ${-r*0.5}`} stroke={HIY} strokeWidth="2" strokeLinecap="round" />
      </G>
    );
  }

  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: "none" }]}>
      <Svg width={W} height={H} style={StyleSheet.absoluteFill}>
        <Rect x="0" y="0" width={W} height={H} fill="#FFEEE8" opacity="0.45" />

        {/* ── RAINBOW ARC — upper sky ── */}
        {RBW.map((col, i) => (
          <Path key={i}
            d={`M ${W*0.04} ${H*0.38} Q ${W*0.50} ${H*(-0.05+i*0.01)} ${W*0.96} ${H*0.38}`}
            stroke={col} strokeWidth="7" fill="none" opacity={0.09+i*0.01} strokeLinecap="round" />
        ))}

        {/* ── SUN with sunglasses — upper-left ── */}
        <Circle cx={W*0.18} cy={68} r={38} fill={SNR} opacity="0.28" />
        <Circle cx={W*0.18} cy={68} r={24} fill={SUN} opacity="0.82" />
        {/* Sunglasses */}
        <Path d={`M ${W*0.18-12} 64 Q ${W*0.18-6} 60 ${W*0.18} 64 Q ${W*0.18+6} 60 ${W*0.18+12} 64 Q ${W*0.18+8} 70 ${W*0.18} 70 Q ${W*0.18-8} 70 ${W*0.18-12} 64 Z`}
          fill="#1A1A2A" opacity="0.80" />
        <Path d={`M ${W*0.18-12} 64 L ${W*0.18-18} 62`} stroke="#1A1A2A" strokeWidth="2" opacity="0.75" />

        {/* BIRDS */}
        <Path d={`M${W*0.50} 32 Q${W*0.515} 26 ${W*0.53} 32`} stroke="#B09080" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.40" />
        <Path d={`M${W*0.56} 22 Q${W*0.575} 16 ${W*0.59} 22`} stroke="#B09080" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.33" />

        {/* ── PALM FAN — top-right ── */}
        <G opacity="0.55">
          {[[-45,-65],[-20,-72],[0,-70],[20,-72],[45,-65],[62,-50]].map(([dx,dy],i)=>(
            <Path key={i} d={`M ${W-10} 10 Q ${W-10+dx*0.35} ${10+dy*0.55} ${W-10+dx} ${10+dy}`}
              stroke={LVG} strokeWidth={5-Math.abs(i-2.5)*0.8} fill="none" strokeLinecap="round" />
          ))}
        </G>

        {/* ── ICE CREAM CONE — partial right edge ── */}
        <G transform={`translate(${W - 26}, ${H*0.26})`} opacity="0.80">
          <Path d="M -14 0 L 0 42 L 14 0 Z" fill="#F0D080" />
          <Path d="M -14 0 L 0 42 L 14 0" stroke="#D0A040" strokeWidth="0.8" fill="none" opacity="0.50" />
          {[-10,-3,4].map((cy2,i)=>(<Path key={i} d={`M${-13+i*1.5} ${cy2} L${13-i*1.5} ${cy2}`} stroke="#D0A040" strokeWidth="0.6" opacity="0.38" />))}
          <Circle cx="0" cy="-2"  r="15" fill={IC3} />
          <Circle cx="0" cy="-21" r="14" fill={IC1} />
          <Circle cx="0" cy="-38" r="12" fill={IC2} />
          <Path d="M 11 -10 Q 15 -4 14 2" stroke={IC3} strokeWidth="3.5" fill="none" strokeLinecap="round" opacity="0.68" />
          <Path d="M -10 -22 Q -14 -16 -12 -8" stroke={IC1} strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.62" />
          <Circle cx="0" cy="-49" r="5" fill="#E83838" />
          <Path d="M 0 -49 Q 4 -55 2 -60" stroke={LVG} strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </G>

        {/* ── HIBISCUS FLOWERS — top-right cluster ── */}
        <G opacity="0.72">{hibiscus(W*0.70, H*0.16, 18)}</G>
        <G opacity="0.62">{hibiscus(W*0.82, H*0.28, 14)}</G>
        <G opacity="0.55">{hibiscus(W*0.60, H*0.22, 12)}</G>
        <G opacity="0.46">{hibiscus(W*0.18, H*0.50, 10)}</G>

        {/* ── WATERMELON POPSICLE — left area ── */}
        <G transform={`translate(20, ${H*0.36})`} opacity="0.70">
          <Rect x="-13" y="-30" width="26" height="32" rx="9" fill={WM} />
          <Rect x="-13" y="-7" width="26" height="9" rx="0" fill="#7DC840" />
          {[[-4,-18],[4,-14],[-6,-6]].map(([sx,sy],i)=>(
            <Ellipse key={i} cx={sx} cy={sy} rx="1.5" ry="2.2" fill="#1A1A1A" opacity="0.52" />
          ))}
          <Rect x="-3" y="2" width="6" height="20" rx="3" fill="#F0D088" />
        </G>

        {/* ── TALL TROPICAL LEAVES — left side ── */}
        <G opacity="0.52">
          <Path d={`M 12 ${H*0.60} Q -8 ${H*0.44} 8 ${H*0.28}`}   stroke={LVG} strokeWidth="12" fill="none" strokeLinecap="round" />
          <Path d={`M 18 ${H*0.60} Q 44 ${H*0.40} 28 ${H*0.22}`}  stroke={LVG} strokeWidth="10" fill="none" strokeLinecap="round" />
          <Path d={`M 10 ${H*0.68} Q -16 ${H*0.58} -8 ${H*0.46}`} stroke={LVD} strokeWidth="8"  fill="none" strokeLinecap="round" />
        </G>

        {/* ── FLAMINGO — right side ── */}
        <G transform={`translate(${W - 36}, ${H*0.46})`} opacity="0.78">
          {/* Leg */}
          <Path d="M 0 62 L -4 118 L -4 126" stroke={FLM} strokeWidth="5" fill="none" strokeLinecap="round" />
          <Path d="M -4 126 L -14 130" stroke={FLM} strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <Path d="M -4 126 L -2 133" stroke={FLM} strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <Circle cx="-4" cy="106" r="3.5" fill={FLM} />
          {/* Folded leg hint */}
          <Path d="M 0 62 Q -9 70 -10 80" stroke={FLM} strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.62" />
          {/* Body */}
          <Ellipse cx="0" cy="36" rx="22" ry="30" fill={FLM} />
          <Ellipse cx="0" cy="36" rx="20" ry="28" fill="#F8C0D0" opacity="0.38" />
          <Path d="M -20 26 Q -29 44 -20 60 Q -10 64 0 60" stroke={FLD} strokeWidth="1.2" fill="none" opacity="0.48" />
          {/* Neck S-curve */}
          <Path d="M 0 8 Q 7 -10 5 -30 Q 3 -48 12 -60" stroke={FLM} strokeWidth="11" fill="none" strokeLinecap="round" />
          <Path d="M 0 8 Q 7 -10 5 -30 Q 3 -48 12 -60" stroke="#F8C0D0" strokeWidth="6"  fill="none" strokeLinecap="round" opacity="0.42" />
          {/* Head */}
          <Circle cx="14" cy="-64" r="11" fill={FLM} />
          <Circle cx="17" cy="-67" r="2.8" fill="#1A1A28" />
          <Circle cx="17.8" cy="-67.8" r="0.9" fill="white" opacity="0.82" />
          {/* Beak */}
          <Path d="M 22 -61 Q 33 -59 31 -57 Q 23 -57 21 -59 Z" fill={FLN} />
          <Path d="M 23 -59 Q 28 -58 28 -57" stroke="#8A4820" strokeWidth="0.9" fill="none" opacity="0.70" />
        </G>

        {/* ── WAVES ── */}
        <Path d={`M 0 ${waveY} Q ${W*0.25} ${waveY-20} ${W*0.50} ${waveY} Q ${W*0.75} ${waveY+20} ${W} ${waveY} L ${W} ${H} L 0 ${H} Z`}
          fill={WAV} opacity="0.52" />
        <Path d={`M 0 ${waveY+16} Q ${W*0.30} ${waveY+5} ${W*0.60} ${waveY+16} Q ${W*0.80} ${waveY+24} ${W} ${waveY+16} L ${W} ${H} L 0 ${H} Z`}
          fill="#88C8E8" opacity="0.38" />

        {/* ── SAND ── */}
        <Path d={`M 0 ${H*0.90} Q ${W*0.40} ${H*0.86} ${W*0.70} ${H*0.90} Q ${W*0.85} ${H*0.93} ${W} ${H*0.90} L ${W} ${H} L 0 ${H} Z`}
          fill={SND} opacity="0.55" />

        {/* ── SEA TURTLE — in wave ── */}
        <G transform={`translate(${W*0.36}, ${waveY + 28})`} opacity="0.62">
          <Ellipse cx="0" cy="0" rx="16" ry="12" fill={TUR} />
          <Ellipse cx="0" cy="0" rx="11" ry="8" fill="#3A9870" opacity="0.65" />
          <Path d="M 0 -8 L 0 8 M -11 0 L 11 0 M -7 -5 L 7 5 M 7 -5 L -7 5"
            stroke="#2A7858" strokeWidth="0.9" fill="none" opacity="0.48" />
          <Path d="M -14 -4 Q -20 -8 -22 -2" stroke={TUR} strokeWidth="5.5" fill="none" strokeLinecap="round" />
          <Path d="M  14 -4 Q  20 -8  22 -2" stroke={TUR} strokeWidth="5.5" fill="none" strokeLinecap="round" />
          <Path d="M -14  4 Q -20  8 -22  2" stroke={TUR} strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <Path d="M  14  4 Q  20  8  22  2" stroke={TUR} strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <Ellipse cx="18" cy="0" rx="6" ry="5" fill={TUR} />
          <Circle cx="21" cy="-2" r="1.5" fill="#1A3A28" />
        </G>

        {/* ── SANDCASTLE — bottom-left ── */}
        <G transform={`translate(64, ${H*0.92})`} opacity="0.68">
          <Rect x="-10" y="-30" width="20" height="30" rx="1" fill={SND} />
          <Path d="M -13 -30 L 0 -42 L 13 -30 Z" fill={SND} />
          <Circle cx="0" cy="-42" r="3.5" fill="#E84040" />
          <Rect x="-27" y="-20" width="15" height="20" rx="1" fill={SND} opacity="0.95" />
          <Path d="M -29 -20 L -19.5 -29 L -10 -20 Z" fill={SND} />
          <Rect x=" 12" y="-20" width="15" height="20" rx="1" fill={SND} opacity="0.95" />
          <Path d="M  10 -20 L  19.5 -29 L  29 -20 Z" fill={SND} />
          <Path d="M -5 0 A 5 7 0 0 1 5 0 Z" fill="#D8C070" opacity="0.75" />
          <Circle cx="-19.5" cy="-13" r="3" fill="#D8C070" opacity="0.72" />
          <Circle cx=" 19.5" cy="-13" r="3" fill="#D8C070" opacity="0.72" />
        </G>

      </Svg>
    </View>
  );
}

function CleanGirlBackground() {
  const W = width; const H = height;
  const GD  = "#c8900a"; // warm gold
  const CR  = "#fef3c7"; // cream
  const HN  = "#fbbf24"; // honey

  function doodleFlower(cx: number, cy: number, r: number, petals: number, col: string) {
    const angles = Array.from({ length: petals }, (_, i) => (360 / petals) * i);
    return (
      <G transform={`translate(${cx}, ${cy})`}>
        {angles.map((a) => {
          const rd = (a * Math.PI) / 180;
          return (
            <Ellipse
              key={a}
              cx={Math.cos(rd) * r}
              cy={Math.sin(rd) * r}
              rx={r * 0.38}
              ry={r * 0.62}
              fill={col}
              transform={`rotate(${a + 90} ${Math.cos(rd) * r} ${Math.sin(rd) * r})`}
            />
          );
        })}
        <Circle cx={0} cy={0} r={r * 0.35} fill={HN} />
      </G>
    );
  }

  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: "none" }]}>
      <Svg width={W} height={H} style={StyleSheet.absoluteFill}>
        {/* Soft cream wash */}
        <Rect x="0" y="0" width={W} height={H} fill="#fdf6e8" opacity="0.45" />

        {/* ── THIN RULE LINES — elegant ── */}
        <Rect x="0" y={H * 0.30} width={W} height="1" fill={GD} opacity="0.08" />
        <Rect x="0" y={H * 0.62} width={W} height="0.8" fill={GD} opacity="0.07" />

        {/* ── CANDLE — upper-right ── */}
        <G transform={`translate(${W - 28}, ${H * 0.18})`} opacity="0.68">
          {/* Flame glow */}
          <Ellipse cx="0" cy="-24" rx="10" ry="16" fill={HN} opacity="0.16" />
          {/* Flame outer */}
          <Path d="M 0 -12 Q -7 -26 0 -40 Q 7 -26 0 -12 Z" fill={HN} opacity="0.85" />
          {/* Flame inner */}
          <Path d="M 0 -12 Q -4 -22 0 -34 Q 4 -22 0 -12 Z" fill={CR} opacity="0.70" />
          {/* Wick */}
          <Path d="M 0 -12 L 0 -8" stroke="#713f12" strokeWidth="1.2" strokeLinecap="round" opacity="0.80" />
          {/* Body */}
          <Rect x="-11" y="-8" width="22" height="44" rx="3" fill={CR} />
          <Rect x="-11" y="-8" width="22" height="44" rx="3" fill="none" stroke={GD} strokeWidth="1" opacity="0.40" />
          {/* Wax drips */}
          <Path d="M -5 -8 Q -7 2 -6 8"  stroke={HN} strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.55" />
          <Path d="M 5  -8 Q 7  2 5  8"   stroke={HN} strokeWidth="2"   fill="none" strokeLinecap="round" opacity="0.45" />
          {/* Plate */}
          <Ellipse cx="0" cy="36" rx="16" ry="5" fill="#e8d0a0" opacity="0.55" />
        </G>

        {/* ── DOODLE FLOWERS — top-left branch ── */}
        <G opacity="0.22">
          <Path d={`M 0 ${H*0.22} Q 24 ${H*0.12} 48 ${H*0.04}`}
            stroke={GD} strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <Path d={`M 24 ${H*0.12} Q 36 ${H*0.04} 56 ${H*0.08}`}
            stroke={GD} strokeWidth="1" fill="none" strokeLinecap="round" />
        </G>
        <G opacity="0.38">{doodleFlower(48, H*0.05, 12, 5, GD)}</G>
        <G opacity="0.28">{doodleFlower(24, H*0.13, 9, 6, "#d4a463")}</G>
        <G opacity="0.22">{doodleFlower(6, H*0.22, 7, 5, GD)}</G>

        {/* ── DOODLE FLOWERS — bottom-right cluster ── */}
        <G opacity="0.28">{doodleFlower(W - 22, H * 0.76, 14, 5, GD)}</G>
        <G opacity="0.20">{doodleFlower(W - 42, H * 0.84, 9,  6, "#d4a463")}</G>
        <G opacity="0.18">{doodleFlower(W - 12, H * 0.88, 8,  5, GD)}</G>

        {/* ── SCATTERED TINY ACCENT FLOWERS ── */}
        <G opacity="0.15">{doodleFlower(W * 0.28, H * 0.42, 7, 5, GD)}</G>
        <G opacity="0.12">{doodleFlower(W * 0.70, H * 0.55, 6, 6, "#c8900a")}</G>
        <G opacity="0.10">{doodleFlower(W * 0.15, H * 0.68, 8, 5, GD)}</G>

        {/* ── SOFT DOTS ── */}
        <Circle cx={W * 0.85} cy={H * 0.40} r="3"   fill={HN} opacity="0.20" />
        <Circle cx={W * 0.10} cy={H * 0.50} r="2.5" fill={GD} opacity="0.16" />
        <Circle cx={W * 0.55} cy={H * 0.20} r="2"   fill={HN} opacity="0.14" />

      </Svg>
    </View>
  );
}

export function ThemeBackground() {
  const { themeVariant, themeName } = useTheme();
  if (themeVariant === "floral")   return <FloralBackground />;
  if (themeVariant === "forest")   return <ForestBackground />;
  if (themeName === "autumn")      return <AutumnBackground />;
  if (themeName === "summer")      return <SummerBackground />;
  if (themeName === "fruit")       return <FruitBackground />;
  if (themeName === "christmas")   return <WinterBackground />;
  if (themeName === "soft")        return <SpaceBackground />;
  if (themeName === "default")     return <SpringBackground />;
  if (themeName === "cleangirl")   return <CleanGirlBackground />;
  return null;
}

export function HeroCardAccent() {
  const { themeVariant } = useTheme();
  if (themeVariant === "floral") return <FloralCardAccent />;
  return null;
}
