import { Theme } from "@/constants/theme";
import {
  Pressable,
  StyleSheet,
  Text,
} from "react-native";

type ButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
};

export default function Button({
  title,
  onPress,
  disabled = false,
}: ButtonProps) {
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <Text style={styles.text}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: Theme.colors.primary,

    height: 54,

    borderRadius: 16,

    alignItems: "center",
    justifyContent: "center",

    shadowColor: "#2563EB",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 16,

    elevation: 4,
  },

  pressed: {
    opacity: 0.9,
    transform: [
      {
        scale: 0.98,
      },
    ],
  },

  disabled: {
    opacity: 0.45,
  },

  text: {
    ...Theme.typography.button,
    color: Theme.colors.white,
  },
});