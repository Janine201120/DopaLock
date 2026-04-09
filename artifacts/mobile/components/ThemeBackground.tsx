import React from "react";
import { Dimensions, StyleSheet, View } from "react-native";
import Svg, { Circle, Ellipse, G } from "react-native-svg";

import { useTheme } from "@/context/ThemeContext";

const { width, height } = Dimensions.get("window");

function FloralBackground() {
  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: "none" }]}>
      <Svg width={width} height={height} style={StyleSheet.absoluteFill}>
        {/* Top-left large flower */}
        <G transform="translate(-30, -25) rotate(12)">
          <Circle cx="44" cy="14" r="24" fill="#e879a0" opacity="0.13" />
          <Circle cx="14" cy="44" r="24" fill="#c084fc" opacity="0.11" />
          <Circle cx="44" cy="74" r="24" fill="#e879a0" opacity="0.12" />
          <Circle cx="74" cy="44" r="24" fill="#c084fc" opacity="0.1" />
          <Circle cx="44" cy="44" r="20" fill="#fce7f3" opacity="0.22" />
        </G>

        {/* Top-right small flower */}
        <G transform={`translate(${width + 15}, -15) rotate(-20)`}>
          <Circle cx="-35" cy="30" r="18" fill="#c084fc" opacity="0.11" />
          <Circle cx="-60" cy="10" r="18" fill="#e879a0" opacity="0.1" />
          <Circle cx="-35" cy="-10" r="18" fill="#fce7f3" opacity="0.13" />
          <Circle cx="-12" cy="30" r="18" fill="#e879a0" opacity="0.1" />
          <Circle cx="-35" cy="10" r="14" fill="#fbcfe8" opacity="0.2" />
        </G>

        {/* Bottom-right large flower */}
        <G transform={`translate(${width + 25}, ${height + 20}) rotate(-8)`}>
          <Circle cx="-44" cy="-14" r="26" fill="#e879a0" opacity="0.13" />
          <Circle cx="-14" cy="-44" r="26" fill="#c084fc" opacity="0.1" />
          <Circle cx="-44" cy="-74" r="26" fill="#e879a0" opacity="0.11" />
          <Circle cx="-74" cy="-44" r="26" fill="#c084fc" opacity="0.12" />
          <Circle cx="-44" cy="-44" r="20" fill="#fce7f3" opacity="0.2" />
        </G>

        {/* Bottom-left small cluster */}
        <G transform={`translate(-10, ${height + 10}) rotate(20)`}>
          <Circle cx="30" cy="-35" r="18" fill="#c084fc" opacity="0.1" />
          <Circle cx="55" cy="-20" r="16" fill="#e879a0" opacity="0.1" />
          <Circle cx="20" cy="-15" r="15" fill="#fce7f3" opacity="0.13" />
        </G>

        {/* Floating petal dots */}
        <Circle cx={width * 0.68} cy={height * 0.28} r="9" fill="#e879a0" opacity="0.09" />
        <Circle cx={width * 0.22} cy={height * 0.55} r="13" fill="#c084fc" opacity="0.08" />
        <Circle cx={width * 0.82} cy={height * 0.52} r="7" fill="#e879a0" opacity="0.1" />
        <Circle cx={width * 0.45} cy={height * 0.82} r="10" fill="#c084fc" opacity="0.08" />
        <Circle cx={width * 0.12} cy={height * 0.35} r="8" fill="#e879a0" opacity="0.09" />
      </Svg>
    </View>
  );
}

function ForestBackground() {
  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: "none" }]}>
      <Svg width={width} height={height} style={StyleSheet.absoluteFill}>
        {/* Top-left leaf cluster */}
        <G transform="translate(-8, -12) rotate(-22)">
          <Ellipse cx="28" cy="50" rx="13" ry="38" fill="#22c55e" opacity="0.11" />
          <Ellipse cx="50" cy="65" rx="11" ry="30" fill="#4ade80" opacity="0.09" />
          <Ellipse cx="12" cy="68" rx="10" ry="28" fill="#22c55e" opacity="0.1" />
        </G>

        {/* Top-right leaf cluster */}
        <G transform={`translate(${width + 8}, -8) rotate(22)`}>
          <Ellipse cx="-28" cy="45" rx="13" ry="36" fill="#4ade80" opacity="0.1" />
          <Ellipse cx="-48" cy="60" rx="11" ry="28" fill="#22c55e" opacity="0.09" />
          <Ellipse cx="-14" cy="62" rx="9" ry="25" fill="#4ade80" opacity="0.08" />
        </G>

        {/* Bottom-left leaves */}
        <G transform={`translate(${width * 0.1}, ${height + 8}) rotate(-28)`}>
          <Ellipse cx="12" cy="-40" rx="12" ry="32" fill="#22c55e" opacity="0.11" />
          <Ellipse cx="32" cy="-28" rx="10" ry="26" fill="#4ade80" opacity="0.09" />
        </G>

        {/* Bottom-right leaves */}
        <G transform={`translate(${width * 0.82}, ${height + 8}) rotate(18)`}>
          <Ellipse cx="10" cy="-42" rx="13" ry="34" fill="#22c55e" opacity="0.1" />
          <Ellipse cx="-10" cy="-28" rx="10" ry="24" fill="#4ade80" opacity="0.08" />
        </G>

        {/* Glowing dots */}
        <Circle cx={width * 0.25} cy={height * 0.18} r="4" fill="#4ade80" opacity="0.18" />
        <Circle cx={width * 0.78} cy={height * 0.38} r="3" fill="#22c55e" opacity="0.15" />
        <Circle cx={width * 0.55} cy={height * 0.72} r="5" fill="#4ade80" opacity="0.14" />
        <Circle cx={width * 0.88} cy={height * 0.65} r="3" fill="#22c55e" opacity="0.13" />
        <Circle cx={width * 0.15} cy={height * 0.78} r="4" fill="#4ade80" opacity="0.14" />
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
