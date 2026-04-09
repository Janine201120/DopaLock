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

  const SX = W * 0.62; const SY = 78; const SR = 26;
  const waveTop = H * 0.785;

  const rayAngles = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: "none" }]}>
      <Svg width={W} height={H} style={StyleSheet.absoluteFill}>

        {/* ── SUN — pastel golden, moderate size, slightly off top ── */}
        <Circle cx={SX} cy={SY} r={SR + 18} fill={SUN_G} opacity="0.28" />
        <Circle cx={SX} cy={SY} r={SR + 8}  fill={SUN_G} opacity="0.45" />
        <Circle cx={SX} cy={SY} r={SR}      fill={SUN_Y} opacity="0.82" />
        {rayAngles.map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const x1 = SX + Math.cos(rad) * (SR + 4);
          const y1 = SY + Math.sin(rad) * (SR + 4);
          const x2 = SX + Math.cos(rad) * (SR + 16);
          const y2 = SY + Math.sin(rad) * (SR + 16);
          return <Path key={i} d={`M${x1} ${y1} L${x2} ${y2}`}
            stroke={RAY_C} strokeWidth="2.8" strokeLinecap="round" opacity="0.65" />;
        })}

        {/* ── BIRDS — very tiny, upper area ── */}
        {([[SX-68, SY-32], [SX-48, SY-46], [SX-26, SY-54]] as [number,number][]).map(([bx,by],i) => (
          <Path key={i} d={`M${bx} ${by} Q${bx+5} ${by-7} ${bx+10} ${by}`}
            stroke={BIRD_C} strokeWidth="1.4" fill="none" strokeLinecap="round"
            opacity={0.48 - i*0.05} />
        ))}

        {/* ── PALM — top-right corner, thin botanical lines, bleeds off edge ── */}
        <G opacity="0.42">
          <Path d={`M ${W+5} -5 Q ${W-15} 50 ${W-55} 110`}
            stroke={PALM_C} strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <Path d={`M ${W+2} 0 Q ${W-50} 14 ${W-90} 20`}
            stroke={PALM_C} strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <Path d={`M ${W+2} 0 Q ${W-40} 35 ${W-75} 65`}
            stroke={PALM_C} strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <Path d={`M ${W+2} 0 Q ${W-20} 48 ${W-22} 90`}
            stroke={PALM_C} strokeWidth="2.0" strokeLinecap="round" fill="none" />
          <Path d={`M ${W+2} 0 Q ${W-60} 28 ${W-100} 52`}
            stroke={PALM_C} strokeWidth="2.0" strokeLinecap="round" fill="none" />
        </G>

        {/* ── SUN HAT — upper-left, bleeds off left edge ── */}
        <G transform={`translate(14, 80)`} opacity="0.62">
          <Ellipse cx="0" cy="0" rx="46" ry="12" fill={HAT_C} stroke={HAT_B} strokeWidth="1.2" />
          <Path d="M -28 -2 Q -26 -40 0 -44 Q 26 -40 28 -2 Z"
            fill={HAT_C} stroke={HAT_B} strokeWidth="1.2" />
          <Path d="M -28 -7 Q 0 -14 28 -7"
            stroke={HAT_R} strokeWidth="5.5" strokeLinecap="round" fill="none" opacity="0.88" />
        </G>

        {/* ── STARFISH — left edge, small, low opacity ── */}
        <Path d={starPath(12, H * 0.44, 11, 4.5)} fill={STAR_C} opacity="0.50" />
        <Path d={starPath(22, H * 0.52,  9, 3.6)} fill={STAR_C} opacity="0.38" />
        <Path d={starPath(10, H * 0.59, 10, 4.0)} fill={STAR_C} opacity="0.44" />

        {/* ── DRINK GLASS — right edge, partially off-screen, sketch style ── */}
        <G transform={`translate(${W + 4}, ${H * 0.36})`} opacity="0.52">
          <Path d="M -20 -62 L -16 38 L 6 38 L 10 -62 Z"
            fill={GLASS_C} opacity="0.35" />
          <Path d="M -20 -62 L -16 38 L 6 38 L 10 -62 Z"
            stroke={WAVE_D} strokeWidth="1.5" fill="none" opacity="0.88" />
          <Rect x="-15" y="-42" width="11" height="10" rx="2" fill="#D8EFFF" opacity="0.80" />
          <Rect x=" -2" y="-48" width="10" height="12" rx="2" fill="#D8EFFF" opacity="0.72" />
          <Rect x="-15" y="-24" width="10" height="9"  rx="2" fill="#D8EFFF" opacity="0.65" />
          <Path d="M -16 6 Q -5 12 6 6 L 6 38 L -16 38 Z" fill={GLASS_C} opacity="0.50" />
          <Circle cx="-5" cy="-65" r="8"  fill={LEM_Y} opacity="0.90" />
          <Circle cx="-5" cy="-65" r="6"  fill={LEM_L} opacity="0.92" />
          {[0,60,120,180,240,300].map((a, i) => {
            const rad2 = (a * Math.PI) / 180;
            return <Path key={i} d={`M-5 -65 L${-5+Math.cos(rad2)*6} ${-65+Math.sin(rad2)*6}`}
              stroke="#C8A018" strokeWidth="0.8" opacity="0.65" />;
          })}
          <Path d="M 4 38 L 10 -88" stroke={STRAW_P} strokeWidth="2.5" strokeLinecap="round" opacity="0.80" />
        </G>

        {/* ── BOTANICAL LEAF — bottom-left, outline only, subtle ── */}
        <G transform={`translate(-8, ${H * 0.68})`} opacity="0.42">
          <Path d="M 20 60 Q 18 30 32 0"  stroke={PALM_C} strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <Path d="M 20 60 Q 38 38 50 14" stroke={PALM_C} strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <Path d="M 20 60 Q 8 40 10 16"  stroke={PALM_C} strokeWidth="1.2" fill="none" strokeLinecap="round" />
          {/* Leaf shapes */}
          <Path d={palmLeaf(32, 0, 48, -18, 12)}  fill="none" stroke={PALM_C} strokeWidth="1.0" opacity="0.80" />
          <Path d={palmLeaf(50, 14, 64, -2, 10)}  fill="none" stroke={PALM_C} strokeWidth="1.0" opacity="0.72" />
          <Path d={palmLeaf(10, 16, 26, 2, -10)}  fill="none" stroke={PALM_C} strokeWidth="1.0" opacity="0.65" />
        </G>

        {/* ── CORAL SQUIGGLE — thin, elegant, between sections ── */}
        <Path
          d={`M ${W*0.30} ${H*0.605}
              Q ${W*0.36} ${H*0.588} ${W*0.42} ${H*0.605}
              Q ${W*0.48} ${H*0.622} ${W*0.54} ${H*0.605}
              Q ${W*0.60} ${H*0.588} ${W*0.65} ${H*0.605}`}
          stroke={CORAL} strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.55" />

        {/* ── BLUE WAVE — bottom, fills softly ── */}
        <Path d={`M 0 ${waveTop + 8}
          Q ${W*0.14} ${waveTop - 16} ${W*0.30} ${waveTop + 8}
          Q ${W*0.46} ${waveTop + 32} ${W*0.64} ${waveTop + 8}
          Q ${W*0.80} ${waveTop - 14} ${W} ${waveTop + 8}
          L ${W} ${H} L 0 ${H} Z`}
          fill={WAVE_C} opacity="0.52" />
        <Path d={`M 0 ${waveTop + 22}
          Q ${W*0.20} ${waveTop + 2} ${W*0.40} ${waveTop + 22}
          Q ${W*0.60} ${waveTop + 42} ${W*0.80} ${waveTop + 22}
          Q ${W*0.92} ${waveTop + 10} ${W} ${waveTop + 22}
          L ${W} ${H} L 0 ${H} Z`}
          fill={WAVE_C} opacity="0.38" />
        <Path d={`M 0 ${waveTop + 8}
          Q ${W*0.14} ${waveTop - 16} ${W*0.30} ${waveTop + 8}
          Q ${W*0.46} ${waveTop + 32} ${W*0.64} ${waveTop + 8}
          Q ${W*0.80} ${waveTop - 14} ${W} ${waveTop + 8}`}
          stroke={WAVE_D} strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.65" />

        {/* ── SEASHELL — wave area, outline only ── */}
        <G transform={`translate(24, ${waveTop + 46})`} opacity="0.65">
          <Path d="M 0 10 Q 20 2 22 -12 Q 24 -28 12 -36 Q 0 -42 -12 -36 Q -24 -28 -22 -12 Q -20 2 0 10 Z"
            fill="none" stroke={SHELL_C} strokeWidth="1.6" />
          <Path d="M 0 10 Q 0 -14 0 -36"    stroke={SHELL_C} strokeWidth="1.0" fill="none" opacity="0.75" />
          <Path d="M 0 10 Q 10 -8 12 -26"   stroke={SHELL_C} strokeWidth="0.9" fill="none" opacity="0.62" />
          <Path d="M 0 10 Q -10 -8 -12 -26" stroke={SHELL_C} strokeWidth="0.9" fill="none" opacity="0.62" />
          <Path d="M 0 10 Q 18 -2 18 -20"   stroke={SHELL_C} strokeWidth="0.8" fill="none" opacity="0.48" />
          <Path d="M 0 10 Q -18 -2 -18 -20" stroke={SHELL_C} strokeWidth="0.8" fill="none" opacity="0.48" />
        </G>

        {/* ── LEMON — wave area center, small ── */}
        <G transform={`translate(${W*0.50}, ${waveTop + 52})`} opacity="0.75">
          <Circle cx="0" cy="0" r="13" fill={LEM_Y} />
          <Circle cx="0" cy="0" r="10" fill={LEM_L} />
          {[0,60,120,180,240,300].map((a, i) => {
            const rad2 = (a * Math.PI) / 180;
            return <Path key={i} d={`M0 0 L${Math.cos(rad2)*10} ${Math.sin(rad2)*10}`}
              stroke="#C8A018" strokeWidth="0.9" opacity="0.70" />;
          })}
          <Circle cx="0" cy="0" r="2" fill="#C8A018" opacity="0.80" />
        </G>

        {/* ── STRAWS — wave area ── */}
        <G transform={`translate(${W*0.56}, ${waveTop + 20})`} opacity="0.65">
          <Path d="M -3 50 L -5 -28" stroke={WAVE_D}  strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <Path d="M  3 50 L  5 -28" stroke={STRAW_P} strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </G>

      </Svg>
    </View>
  );
}

export function ThemeBackground() {
  const { themeVariant, themeName } = useTheme();
  if (themeVariant === "floral") return <FloralBackground />;
  if (themeVariant === "forest") return <ForestBackground />;
  if (themeName === "summer") return <SummerBackground />;
  return null;
}

export function HeroCardAccent() {
  const { themeVariant } = useTheme();
  if (themeVariant === "floral") return <FloralCardAccent />;
  return null;
}
