import React from "react";
import { Dimensions, StyleSheet, View } from "react-native";
import Svg, { Circle, Ellipse, G, Path } from "react-native-svg";

import { useTheme } from "@/context/ThemeContext";

const { width, height } = Dimensions.get("window");

function FloralBackground() {
  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: "none" }]}>
      <Svg width={width} height={height} style={StyleSheet.absoluteFill}>
        {/* Top-right branch */}
        <G transform={`translate(${width - 20}, 0)`} opacity="0.22">
          <Path d="M 60 0 Q 30 40 10 80 Q -10 120 15 150" stroke="#9b8ec4" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <Circle cx="25" cy="52" r="9" fill="#c4b0e0" />
          <Circle cx="25" cy="52" r="5" fill="#9b8ec4" />
          <Circle cx="12" cy="76" r="7" fill="#d4c5f0" />
          <Circle cx="12" cy="76" r="4" fill="#9b8ec4" />
          <Circle cx="20" cy="100" r="8" fill="#c4b0e0" />
          <Circle cx="20" cy="100" r="4" fill="#9b8ec4" />
          <Path d="M 0 60 Q -15 48 -10 35" stroke="#9b8ec4" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <Circle cx="-10" cy="35" r="6" fill="#c4e8d4" />
          <Circle cx="-10" cy="35" r="3" fill="#7ab89c" />
          <Path d="M 10 92 Q -5 80 0 66" stroke="#9b8ec4" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <Circle cx="0" cy="66" r="5" fill="#c4e8d4" />
          <Circle cx="0" cy="66" r="3" fill="#7ab89c" />
        </G>

        {/* Bottom-left branch */}
        <G transform={`translate(0, ${height - 80})`} opacity="0.18">
          <Path d="M -10 80 Q 20 40 40 10 Q 60 -20 50 -50" stroke="#9b8ec4" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <Circle cx="32" cy="20" r="8" fill="#c4b0e0" />
          <Circle cx="32" cy="20" r="4" fill="#9b8ec4" />
          <Circle cx="22" cy="44" r="7" fill="#d4c5f0" />
          <Circle cx="22" cy="44" r="3.5" fill="#9b8ec4" />
          <Path d="M 36 16 Q 52 6 60 -8" stroke="#9b8ec4" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <Circle cx="60" cy="-8" r="6" fill="#c4e8d4" />
          <Circle cx="60" cy="-8" r="3" fill="#7ab89c" />
        </G>

        {/* Top-left tiny cluster */}
        <G transform="translate(-5, -5)" opacity="0.14">
          <Circle cx="20" cy="30" r="11" fill="#d4c5f0" />
          <Circle cx="20" cy="30" r="6" fill="#9b8ec4" />
          <Circle cx="36" cy="18" r="8" fill="#c4e8d4" />
          <Circle cx="36" cy="18" r="4" fill="#7ab89c" />
          <Circle cx="8" cy="52" r="7" fill="#c4b0e0" />
          <Circle cx="8" cy="52" r="4" fill="#9b8ec4" />
        </G>

        {/* Scattered petals */}
        <Circle cx={width * 0.72} cy={height * 0.35} r="5" fill="#c4b0e0" opacity="0.15" />
        <Circle cx={width * 0.15} cy={height * 0.62} r="6" fill="#9b8ec4" opacity="0.12" />
        <Circle cx={width * 0.85} cy={height * 0.70} r="4" fill="#7ab89c" opacity="0.13" />
      </Svg>
    </View>
  );
}

function FloralCardAccent() {
  return (
    <Svg width={90} height={90} style={{ position: "absolute", right: -6, top: -6, opacity: 0.25 }}>
      <G transform="translate(90, 0) rotate(0)">
        <Path d="M 0 10 Q -20 40 -30 70 Q -40 90 -20 95" stroke="#9b8ec4" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <Circle cx="-18" cy="44" r="8" fill="#c4b0e0" />
        <Circle cx="-18" cy="44" r="4" fill="#9b8ec4" />
        <Circle cx="-26" cy="66" r="7" fill="#d4c5f0" />
        <Circle cx="-26" cy="66" r="3.5" fill="#9b8ec4" />
        <Path d="M -24 40 Q -38 30 -35 18" stroke="#9b8ec4" strokeWidth="1.1" fill="none" strokeLinecap="round" />
        <Circle cx="-35" cy="18" r="5" fill="#c4e8d4" />
        <Circle cx="-35" cy="18" r="2.5" fill="#7ab89c" />
      </G>
    </Svg>
  );
}

function ForestBackground() {
  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: "none" }]}>
      <Svg width={width} height={height} style={StyleSheet.absoluteFill}>
        {/* Top-right leaf branch */}
        <G transform={`translate(${width + 10}, -10)`} opacity="0.18">
          <Path d="M -10 0 Q -30 40 -20 80 Q -10 110 -30 130" stroke="#4db87a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <Ellipse cx="-36" cy="35" rx="8" ry="20" fill="#4db87a" transform="rotate(-30, -36, 35)" />
          <Ellipse cx="-24" cy="60" rx="7" ry="18" fill="#6cda9b" transform="rotate(20, -24, 60)" />
          <Ellipse cx="-38" cy="85" rx="9" ry="22" fill="#4db87a" transform="rotate(-15, -38, 85)" />
          <Path d="M -22 56 Q -6 46 -2 30" stroke="#4db87a" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <Ellipse cx="-2" cy="30" rx="6" ry="15" fill="#6cda9b" transform="rotate(25, -2, 30)" />
        </G>

        {/* Bottom-left leaf branch */}
        <G transform={`translate(-10, ${height + 10})`} opacity="0.16">
          <Path d="M 0 0 Q 20 -30 10 -70 Q 0 -100 20 -120" stroke="#4db87a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <Ellipse cx="24" cy="-45" rx="7" ry="19" fill="#6cda9b" transform="rotate(30, 24, -45)" />
          <Ellipse cx="16" cy="-75" rx="8" ry="20" fill="#4db87a" transform="rotate(-20, 16, -75)" />
          <Ellipse cx="26" cy="-100" rx="7" ry="17" fill="#6cda9b" transform="rotate(15, 26, -100)" />
        </G>

        {/* Glow dots */}
        <Circle cx={width * 0.22} cy={height * 0.18} r="3.5" fill="#6cda9b" opacity="0.2" />
        <Circle cx={width * 0.82} cy={height * 0.42} r="3" fill="#4db87a" opacity="0.18" />
        <Circle cx={width * 0.60} cy={height * 0.75} r="4" fill="#6cda9b" opacity="0.17" />
        <Circle cx={width * 0.12} cy={height * 0.55} r="3" fill="#4db87a" opacity="0.16" />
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
