import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef } from "react";
import {
    Animated,
    StyleSheet,
    Text
} from "react-native";

import { Theme } from "@/constants/theme";

type ToastProps = {
  visible: boolean;
  message: string;
  type?: "success" | "error";
};

export default function Toast({
  visible,
  message,
  type = "success",
}: ToastProps) {
  const opacity = useRef(
    new Animated.Value(0)
  ).current;

  useEffect(() => {
    if (visible) {
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.delay(2200),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity,
          backgroundColor:
            type === "success"
              ? Theme.colors.found
              : Theme.colors.error,
        },
      ]}
    >
      <Ionicons
        name={
          type === "success"
            ? "checkmark-circle"
            : "close-circle"
        }
        size={22}
        color={Theme.colors.white}
      />

      <Text style={styles.text}>
        {message}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 60,
    left: 20,
    right: 20,

    flexDirection: "row",
    alignItems: "center",

    padding: 16,
    borderRadius: 16,

    zIndex: 999,

    ...Theme.shadow.medium,
  },

  text: {
    flex: 1,
    marginLeft: 12,
    color: Theme.colors.white,
    ...Theme.typography.bodyMedium,
  },
});