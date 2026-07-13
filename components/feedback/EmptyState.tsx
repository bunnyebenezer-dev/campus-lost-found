import { Theme } from "@/constants/theme";
import {
    StyleSheet,
    Text,
    View,
} from "react-native";

type EmptyStateProps = {
  title: string;
  message: string;
};

export default function EmptyState({
  title,
  message,
}: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {title}
      </Text>

      <Text style={styles.message}>
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    padding: Theme.spacing.xl,
  },

  title: {
    ...Theme.typography.heading3,
    color: Theme.colors.text,
    marginBottom: Theme.spacing.sm,
  },

  message: {
    ...Theme.typography.body,
    color: Theme.colors.textSecondary,
    textAlign: "center",
  },
});