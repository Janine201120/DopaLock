import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text } from "react-native";

import { useColors } from "@/hooks/useColors";

type Props = {
  message: string | null;
  onDone: () => void;
};

export function MotivationToast({ message, onDone }: Props) {
  const colors = useColors();
  const translateY = useRef(new Animated.Value(-60)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!message) return;
    Animated.sequence([
      Animated.parallel([
        Animated.spring(translateY, { toValue: 0, friction: 8, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }),
      ]),
      Animated.delay(1800),
      Animated.parallel([
        Animated.timing(translateY, { toValue: -60, duration: 250, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0, duration: 250, useNativeDriver: true }),
      ]),
    ]).start(() => {
      translateY.setValue(-60);
      opacity.setValue(0);
      onDone();
    });
  }, [message]);

  if (!message) return null;

  const styles = StyleSheet.create({
    toast: {
      position: "absolute",
      top: 60,
      left: 20,
      right: 20,
      backgroundColor: colors.foreground,
      borderRadius: colors.radius,
      padding: 14,
      alignItems: "center",
      zIndex: 999,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 8,
    },
    text: {
      color: colors.background,
      fontSize: 15,
      fontWeight: "700",
    },
  });

  return (
    <Animated.View style={[styles.toast, { transform: [{ translateY }], opacity }]}>
      <Text style={styles.text}>{message}</Text>
    </Animated.View>
  );
}
