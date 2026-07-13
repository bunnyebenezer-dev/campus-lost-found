import {
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Theme } from "@/constants/theme";

export default function ReportScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Report Item
      </Text>

      <Text style={styles.description}>
        Report a lost item or upload a found item.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
    padding: Theme.spacing.xl,
    justifyContent: "center",
  },

  title: {
    ...Theme.typography.heading1,
    color: Theme.colors.text,
    marginBottom: Theme.spacing.sm,
  },

  description: {
    ...Theme.typography.body,
    color: Theme.colors.textSecondary,
  },
});