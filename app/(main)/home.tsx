import { router } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import ItemCard from "@/components/items/ItemCard";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { Theme } from "@/constants/theme";
import { useItems } from "@/context/ItemContext";

export default function HomeScreen() {
  const { items } = useItems();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>
        CampusFind
      </Text>

      <Text style={styles.subtitle}>
        Find lost items around campus.
      </Text>

      <Card>
        <Text style={styles.cardTitle}>
          Report an Item
        </Text>

        <Text style={styles.cardText}>
          Report a lost item or upload a found item to help others.
        </Text>

        <Button
          title="Go to Report"
          onPress={() => router.push("/(main)/report")}
        />
      </Card>

      <View style={styles.spacing} />

      <Text style={styles.sectionTitle}>
        Recent Reports
      </Text>

      <View style={styles.spacing} />

      {items.length === 0 ? (
        <Text style={styles.emptyText}>
          No reports yet.
        </Text>
      ) : (
        items.map((item) => (
          <View
            key={item.id}
            style={styles.itemSpacing}
          >
            <ItemCard
  item={item}
  onPress={() =>
    router.push({
      pathname: "/(main)/details",
      params: {
        id: item.id,
      },
    })
  }
/>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },

  content: {
    padding: Theme.spacing.xl,
    paddingBottom: Theme.spacing.xxl,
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

  sectionTitle: {
    ...Theme.typography.heading2,
    color: Theme.colors.text,
  },

  emptyText: {
    ...Theme.typography.body,
    color: Theme.colors.textSecondary,
    textAlign: "center",
    marginTop: Theme.spacing.lg,
  },

  spacing: {
    height: Theme.spacing.md,
  },

  itemSpacing: {
    marginBottom: Theme.spacing.md,
  },
});