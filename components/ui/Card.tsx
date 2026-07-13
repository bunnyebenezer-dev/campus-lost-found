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
      style={[
        styles.card,
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.radius.medium,
    padding: Theme.spacing.md,
    ...Theme.shadow.small,
  },
});