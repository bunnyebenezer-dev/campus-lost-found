import { Theme } from "@/constants/theme";
import {
  StyleSheet,
  View,
  ViewProps,
} from "react-native";

type CardProps = ViewProps & {
  children: React.ReactNode;
};

export default function Card({
  children,
  style,
  ...props
}: CardProps) {
  return (
    <View
      {...props}
      style={[
        styles.card,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Theme.colors.surface,

    borderRadius: 22,

    padding: Theme.spacing.xl,

    borderWidth: 1,
    borderColor: Theme.colors.border,

    shadowColor: "#0F172A",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.06,
    shadowRadius: 24,

    elevation: 4,

    marginBottom: Theme.spacing.lg,
  },
});