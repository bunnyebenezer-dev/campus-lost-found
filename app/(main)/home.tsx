import {
  StyleSheet,
  Text,
  View,
} from "react-native";

import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { Theme } from "@/constants/theme";
import { router } from "expo-router";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        CampusFind
      </Text>

      <Text style={styles.subtitle}>
        Find lost items around campus.
      </Text>

      <Card>
        <Text style={styles.cardTitle}>
          Lost Items
        </Text>

        <Text style={styles.cardText}>
          Report missing belongings and let the
          community help you find them.
        </Text>

        <Button
  title="Report Lost Item"
  onPress={() => router.push("/(main)/report")}
/>
      </Card>

      <View style={styles.spacing} />

      <Card>
        <Text style={styles.cardTitle}>
          Found Items
        </Text>

        <Text style={styles.cardText}>
          Upload items you have found and help
          return them to their owners.
        </Text>

        <Button
  title="Report Found Item"
  onPress={() => router.push("/(main)/report")}
/>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
    padding: Theme.spacing.xl,
  },

  title: {
    ...Theme.typography.heading1,
    color: Theme.colors.text,
    marginTop: Theme.spacing.xl,
  },

  subtitle: {
    ...Theme.typography.body,
    color: Theme.colors.textSecondary,
    marginTop: Theme.spacing.sm,
    marginBottom: Theme.spacing.xl,
  },

  cardTitle: {
    ...Theme.typography.heading3,
    color: Theme.colors.text,
    marginBottom: Theme.spacing.sm,
  },

  cardText: {
    ...Theme.typography.body,
    color: Theme.colors.textSecondary,
    marginBottom: Theme.spacing.md,
  },

  spacing: {
    height: Theme.spacing.md,
  },
});