import React from "react";
import { Dimensions, StyleSheet, View } from "react-native";
import Svg, { Circle, Ellipse, G, Path } from "react-native-svg";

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

function SummerBackground() {
  // Pastel, airy palette — nothing saturated
  const sunHalo  = "#F5DEC8"; // very pale warm blush for glow
  const sunBody  = "#F0CBA8"; // soft peach-warm sun body
  const rayTone  = "#F0D0B0"; // barely-there ray color
  const glassC   = "#DAEDF0"; // soft icy blue glass
  const lemonC   = "#F5E8C0"; // very pale lemon

  const W = width;
  const H = height;

  // Sun mostly off-screen, upper-right — only halos bleed in
  const SX = W + 10;
  const SY = -10;
  const SR = 80;

  // Light streaks fanning downward-left — very subtle
  const rayAngles = [175, 195, 215, 235, 255];

  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: "none" }]}>
      <Svg width={W} height={H} style={StyleSheet.absoluteFill}>

        {/* ── SUN HALOS — only atmosphere, no solid disk visible ── */}
        <Circle cx={SX} cy={SY} r={SR + 90} fill={sunHalo} opacity="0.07" />
        <Circle cx={SX} cy={SY} r={SR + 55} fill={sunHalo} opacity="0.09" />
        <Circle cx={SX} cy={SY} r={SR + 28} fill={sunBody} opacity="0.11" />
        <Circle cx={SX} cy={SY} r={SR}      fill={sunBody} opacity="0.13" />

        {/* Light rays — almost invisible streaks */}
        {rayAngles.map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const x1 = SX + Math.cos(rad) * SR;
          const y1 = SY + Math.sin(rad) * SR;
          const x2 = SX + Math.cos(rad) * (SR + 100 + i * 18);
          const y2 = SY + Math.sin(rad) * (SR + 100 + i * 18);
          return (
            <Path key={i}
              d={`M${x1} ${y1} L${x2} ${y2}`}
              stroke={rayTone}
              strokeWidth={2.5 - i * 0.3}
              strokeLinecap="round"
              opacity={0.08 - i * 0.008}
            />
          );
        })}

        {/* ── SUN HAT — upper-left, thin outline, light straw yellow ── */}
        <G transform={`translate(28, 52)`} opacity="0.32">
          {/* Brim — wide flat ellipse */}
          <Ellipse cx="0" cy="0" rx="38" ry="10"
            fill="#F8F0C0" stroke="#DDD090" strokeWidth="1.0" />
          {/* Crown — dome */}
          <Path d="M -20 0 Q -18 -32 0 -36 Q 18 -32 20 0 Z"
            fill="#F8F0C0" stroke="#DDD090" strokeWidth="1.0" />
          {/* Ribbon stripe */}
          <Path d="M -20 -4 Q 0 -8 20 -4"
            stroke="#F0C8B0" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.80" />
        </G>

        {/* ── DAISY — mid-right edge, light pastel petals ── */}
        {(() => {
          const DX = W - 22; const DY = H * 0.38; const PR = 9; const CR = 4;
          const petalAngles = [0, 45, 90, 135, 180, 225, 270, 315];
          return (
            <G transform={`translate(${DX}, ${DY})`} opacity="0.30">
              {petalAngles.map((a, i) => {
                const rad = (a * Math.PI) / 180;
                const px = Math.cos(rad) * PR; const py = Math.sin(rad) * PR;
                return (
                  <Ellipse key={i}
                    cx={px} cy={py} rx="5" ry="7"
                    fill="#FFF8D0" stroke="#EEE8A0" strokeWidth="0.7"
                    transform={`rotate(${a} ${px} ${py})`}
                  />
                );
              })}
              <Circle cx="0" cy="0" r={CR} fill="#F8E090" stroke="#DDD070" strokeWidth="0.8" />
            </G>
          );
        })()}

        {/* ── SECOND SMALL DAISY — upper area ── */}
        {(() => {
          const DX = W * 0.32; const DY = 38; const PR = 6; const CR = 3;
          const petalAngles = [0, 60, 120, 180, 240, 300];
          return (
            <G transform={`translate(${DX}, ${DY})`} opacity="0.22">
              {petalAngles.map((a, i) => {
                const rad = (a * Math.PI) / 180;
                const px = Math.cos(rad) * PR; const py = Math.sin(rad) * PR;
                return (
                  <Ellipse key={i}
                    cx={px} cy={py} rx="3.5" ry="5.5"
                    fill="#FFF8D0" stroke="#EEE8A0" strokeWidth="0.6"
                    transform={`rotate(${a} ${px} ${py})`}
                  />
                );
              })}
              <Circle cx="0" cy="0" r={CR} fill="#F8E090" stroke="#DDD070" strokeWidth="0.7" />
            </G>
          );
        })()}

        {/* ── GENTLE WAVE — bottom-center ── */}
        <Path
          d={`M 0 ${H - 28} Q ${W * 0.18} ${H - 44} ${W * 0.38} ${H - 28} Q ${W * 0.58} ${H - 12} ${W * 0.78} ${H - 28} Q ${W * 0.9} ${H - 38} ${W} ${H - 28}`}
          stroke="#D8EEF0" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.45"
        />
        <Path
          d={`M 0 ${H - 18} Q ${W * 0.22} ${H - 32} ${W * 0.44} ${H - 18} Q ${W * 0.66} ${H - 4} ${W * 0.84} ${H - 18} Q ${W * 0.94} ${H - 26} ${W} ${H - 18}`}
          stroke="#D8EEF0" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.30"
        />

        {/* ── DRINK GLASS — bottom-right, thin line only ── */}
        <G transform={`translate(${W - 14}, ${H - 90})`} opacity="0.32">
          <Path d="M -10 -36 L -7 30 L 7 30 L 10 -36 Z"
            stroke={glassC} strokeWidth="1.2" fill="none" opacity="0.90" />
          <Path d="M -7 8 Q 0 12 7 8 L 7 30 L -7 30 Z"
            fill={glassC} opacity="0.40" />
          <Path d="M 3 30 L 0 -52"
            stroke="#E6B8A2" strokeWidth="1.5" strokeLinecap="round" opacity="0.75" />
        </G>

        {/* ── LEMON SLICE — bottom-left, tiny + airy ── */}
        <G transform={`translate(14, ${H - 42})`} opacity="0.28">
          <Circle cx="0" cy="0" r="20" fill={lemonC} />
          <Circle cx="0" cy="0" r="16" fill="#F8EED4" />
          {[0, 60, 120, 180, 240, 300].map((a, i) => {
            const rad = (a * Math.PI) / 180;
            return (
              <Path key={i}
                d={`M 0 0 L ${Math.cos(rad)*16} ${Math.sin(rad)*16}`}
                stroke="#E6C890" strokeWidth="0.8" opacity="0.60" />
            );
          })}
          <Circle cx="0" cy="0" r="2.5" fill="#E6C890" opacity="0.65" />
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
