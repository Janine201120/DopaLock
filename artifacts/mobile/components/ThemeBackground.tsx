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

function ForestBackground() {
  const leafDark = "#2d7a4f";
  const leafLight = "#4aab72";
  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: "none" }]}>
      <Svg width={width} height={height} style={StyleSheet.absoluteFill}>
        {/* Top-right leaf branch */}
        <G transform={`translate(${width + 10}, -10)`} opacity="0.22">
          <Path d="M -10 0 Q -30 40 -20 80 Q -10 110 -30 130" stroke={leafDark} strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <Ellipse cx="-36" cy="35" rx="8" ry="20" fill={leafDark} transform="rotate(-30, -36, 35)" />
          <Ellipse cx="-24" cy="60" rx="7" ry="18" fill={leafLight} transform="rotate(20, -24, 60)" />
          <Ellipse cx="-38" cy="85" rx="9" ry="22" fill={leafDark} transform="rotate(-15, -38, 85)" />
          <Path d="M -22 56 Q -6 46 -2 30" stroke={leafDark} strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <Ellipse cx="-2" cy="30" rx="6" ry="15" fill={leafLight} transform="rotate(25, -2, 30)" />
          <Path d="M -28 78 Q -44 68 -42 52" stroke={leafDark} strokeWidth="1.1" fill="none" strokeLinecap="round" />
          <Ellipse cx="-42" cy="52" rx="6" ry="14" fill={leafDark} transform="rotate(-35, -42, 52)" />
        </G>

        {/* Bottom-left leaf branch */}
        <G transform={`translate(-10, ${height + 10})`} opacity="0.20">
          <Path d="M 0 0 Q 20 -30 10 -70 Q 0 -100 20 -120" stroke={leafDark} strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <Ellipse cx="24" cy="-45" rx="7" ry="19" fill={leafLight} transform="rotate(30, 24, -45)" />
          <Ellipse cx="16" cy="-75" rx="8" ry="20" fill={leafDark} transform="rotate(-20, 16, -75)" />
          <Ellipse cx="26" cy="-100" rx="7" ry="17" fill={leafLight} transform="rotate(15, 26, -100)" />
          <Path d="M 8 -62 Q 24 -52 30 -38" stroke={leafDark} strokeWidth="1.1" fill="none" strokeLinecap="round" />
          <Ellipse cx="30" cy="-38" rx="6" ry="14" fill={leafDark} transform="rotate(40, 30, -38)" />
        </G>

        {/* Scattered accent dots */}
        <Circle cx={width * 0.22} cy={height * 0.18} r="4" fill={leafLight} opacity="0.22" />
        <Circle cx={width * 0.82} cy={height * 0.42} r="3.5" fill={leafDark} opacity="0.18" />
        <Circle cx={width * 0.60} cy={height * 0.75} r="4.5" fill={leafLight} opacity="0.20" />
        <Circle cx={width * 0.12} cy={height * 0.55} r="3" fill={leafDark} opacity="0.16" />
      </Svg>
    </View>
  );
}

export function ThemeBackground() {
  const { themeVariant } = useTheme();
  if (themeVariant === "floral") return <FloralBackground />;
  if (themeVariant === "forest") return <ForestBackground />;
  return null;
}

export function HeroCardAccent() {
  const { themeVariant } = useTheme();
  if (themeVariant === "floral") return <FloralCardAccent />;
  return null;
}
