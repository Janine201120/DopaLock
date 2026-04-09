import React from "react";
import { Dimensions, StyleSheet, View } from "react-native";
import Svg, { Circle, Ellipse, G } from "react-native-svg";

import { useTheme } from "@/context/ThemeContext";

const { width, height } = Dimensions.get("window");

function FloralBackground() {
  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: "none" }]}>
      <Svg width={width} height={height} style={StyleSheet.absoluteFill}>
        {/* Top-left flower cluster — lavender + sage */}
        <G transform="translate(-28, -22) rotate(10)">
          <Circle cx="44" cy="14" r="22" fill="#9b8ec4" opacity="0.11" />
          <Circle cx="14" cy="44" r="22" fill="#7ab89c" opacity="0.09" />
          <Circle cx="44" cy="74" r="22" fill="#9b8ec4" opacity="0.1" />
          <Circle cx="74" cy="44" r="22" fill="#7ab89c" opacity="0.08" />
          <Circle cx="44" cy="44" r="18" fill="#ede8df" opacity="0.18" />
        </G>

        {/* Top-right small flower — softer */}
        <G transform={`translate(${width + 12}, -12) rotate(-18)`}>
          <Circle cx="-32" cy="28" r="16" fill="#7ab89c" opacity="0.1" />
          <Circle cx="-54" cy="10" r="16" fill="#9b8ec4" opacity="0.09" />
          <Circle cx="-32" cy="-8" r="16" fill="#ede8df" opacity="0.12" />
          <Circle cx="-12" cy="28" r="16" fill="#9b8ec4" opacity="0.09" />
          <Circle cx="-32" cy="10" r="12" fill="#f7f2ec" opacity="0.18" />
        </G>

        {/* Bottom-right flower */}
        <G transform={`translate(${width + 22}, ${height + 18}) rotate(-8)`}>
          <Circle cx="-42" cy="-12" r="24" fill="#9b8ec4" opacity="0.1" />
          <Circle cx="-12" cy="-42" r="24" fill="#7ab89c" opacity="0.09" />
          <Circle cx="-42" cy="-72" r="24" fill="#9b8ec4" opacity="0.1" />
          <Circle cx="-72" cy="-42" r="24" fill="#7ab89c" opacity="0.09" />
          <Circle cx="-42" cy="-42" r="18" fill="#ede8df" opacity="0.17" />
        </G>

        {/* Bottom-left small cluster */}
        <G transform={`translate(-8, ${height + 8}) rotate(18)`}>
          <Circle cx="28" cy="-32" r="16" fill="#7ab89c" opacity="0.09" />
          <Circle cx="50" cy="-18" r="14" fill="#9b8ec4" opacity="0.09" />
          <Circle cx="18" cy="-14" r="13" fill="#ede8df" opacity="0.12" />
        </G>

        {/* Floating accent dots */}
        <Circle cx={width * 0.68} cy={height * 0.28} r="8" fill="#9b8ec4" opacity="0.08" />
        <Circle cx={width * 0.22} cy={height * 0.55} r="11" fill="#7ab89c" opacity="0.07" />
        <Circle cx={width * 0.82} cy={height * 0.52} r="6" fill="#9b8ec4" opacity="0.09" />
        <Circle cx={width * 0.45} cy={height * 0.82} r="9" fill="#7ab89c" opacity="0.07" />
        <Circle cx={width * 0.12} cy={height * 0.35} r="7" fill="#9b8ec4" opacity="0.08" />
      </Svg>
    </View>
  );
}

function ForestBackground() {
  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: "none" }]}>
      <Svg width={width} height={height} style={StyleSheet.absoluteFill}>
        {/* Top-left leaf cluster */}
        <G transform="translate(-8, -12) rotate(-20)">
          <Ellipse cx="28" cy="50" rx="12" ry="36" fill="#4db87a" opacity="0.1" />
          <Ellipse cx="48" cy="64" rx="10" ry="28" fill="#6cda9b" opacity="0.08" />
          <Ellipse cx="12" cy="66" rx="9" ry="26" fill="#4db87a" opacity="0.09" />
        </G>

        {/* Top-right leaf cluster */}
        <G transform={`translate(${width + 8}, -8) rotate(20)`}>
          <Ellipse cx="-28" cy="44" rx="12" ry="34" fill="#6cda9b" opacity="0.09" />
          <Ellipse cx="-46" cy="58" rx="10" ry="26" fill="#4db87a" opacity="0.08" />
        </G>

        {/* Bottom-left leaves */}
        <G transform={`translate(${width * 0.1}, ${height + 8}) rotate(-26)`}>
          <Ellipse cx="12" cy="-38" rx="11" ry="30" fill="#4db87a" opacity="0.1" />
          <Ellipse cx="30" cy="-26" rx="9" ry="24" fill="#6cda9b" opacity="0.08" />
        </G>

        {/* Bottom-right leaves */}
        <G transform={`translate(${width * 0.82}, ${height + 8}) rotate(16)`}>
          <Ellipse cx="10" cy="-40" rx="12" ry="32" fill="#4db87a" opacity="0.09" />
          <Ellipse cx="-8" cy="-26" rx="9" ry="22" fill="#6cda9b" opacity="0.07" />
        </G>

        {/* Glowing dots */}
        <Circle cx={width * 0.25} cy={height * 0.18} r="4" fill="#6cda9b" opacity="0.16" />
        <Circle cx={width * 0.78} cy={height * 0.38} r="3" fill="#4db87a" opacity="0.14" />
        <Circle cx={width * 0.55} cy={height * 0.72} r="5" fill="#6cda9b" opacity="0.13" />
        <Circle cx={width * 0.88} cy={height * 0.65} r="3" fill="#4db87a" opacity="0.12" />
        <Circle cx={width * 0.15} cy={height * 0.78} r="4" fill="#6cda9b" opacity="0.13" />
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
