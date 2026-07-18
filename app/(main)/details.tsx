import {
    StyleSheet,
    Text,
    View,
} from "react-native";

import { router, useLocalSearchParams } from "expo-router";

import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { Theme } from "@/constants/theme";
import { useItems } from "@/context/ItemContext";

export default function DetailsScreen() {
  const { id } = useLocalSearchParams();
  const { items } = useItems();

  const item = items.find(
    (item) => item.id === id
  );

  if (!item) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>
          Item not found
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Button
        title="Back"
        onPress={() => router.back()}
      />

      <View style={styles.spacing} />

      <Text style={styles.title}>
        Item Details
      </Text>

      <Card>
        <Text style={styles.name}>
          {item.name}
        </Text>

        <Text style={styles.details}>
          Status: {item.type}
        </Text>

        <Text style={styles.details}>
          Category: {item.category}
        </Text>

        <Text style={styles.details}>
          Location: {item.location}
        </Text>

        <Text style={styles.details}>
          Description: {item.description}
        </Text>

        <Text style={styles.details}>
  Reported:
  {" "}
  {item.dateCreated
    ? new Date(item.dateCreated).toLocaleDateString()
    : "Unknown"}
</Text>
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
    marginBottom: Theme.spacing.lg,
  },

  name: {
    ...Theme.typography.heading2,
    color: Theme.colors.text,
    marginBottom: Theme.spacing.md,
  },

  details: {
    ...Theme.typography.body,
    color: Theme.colors.textSecondary,
    marginTop: Theme.spacing.sm,
  },

  spacing: {
    height: Theme.spacing.md,
  },
});