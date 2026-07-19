import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import ItemCard from "@/components/items/ItemCard";
import Card from "@/components/ui/Card";
import Dropdown from "@/components/ui/Dropdown";
import Input from "@/components/ui/Input";
import { Theme } from "@/constants/theme";
import { useItems } from "@/context/ItemContext";

const categories = [
  "All",
  "Electronics",
  "ID Card",
  "Wallet",
  "Keys",
  "Bag",
  "Books",
  "Clothing",
  "Other",
];

export default function SearchScreen() {
  const { items } = useItems();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<
    "All" | "Lost" | "Found"
  >("All");
  const [category, setCategory] = useState("All");

  const filteredItems = items.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      status === "All" ||
      item.type === status;

    const matchesCategory =
      category === "All" ||
      item.category === category;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesCategory
    );
  });

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>
        Search
      </Text>

      <Text style={styles.subtitle}>
        Quickly find reported items.
      </Text>

      <Input
        value={search}
        onChangeText={setSearch}
        placeholder="Search by item name..."
      />

      <Card style={styles.filterCard}>
        <Text style={styles.label}>
          Status
        </Text>

        <View style={styles.segment}>
          {["All", "Lost", "Found"].map(
            (option) => (
              <Pressable
                key={option}
                onPress={() =>
                  setStatus(
                    option as
                      | "All"
                      | "Lost"
                      | "Found"
                  )
                }
                style={[
                  styles.segmentButton,
                  status === option &&
                    styles.segmentActive,
                ]}
              >
                <Text
                  style={[
                    styles.segmentText,
                    status === option &&
                      styles.segmentTextActive,
                  ]}
                >
                  {option}
                </Text>
              </Pressable>
            )
          )}
        </View>

        <Text style={styles.label}>
          Category
        </Text>

        <Dropdown
          value={category}
          options={categories}
          onSelect={setCategory}
        />
      </Card>

      <View style={styles.resultsHeader}>
        <Text style={styles.resultsTitle}>
          Results
        </Text>

        <Text style={styles.count}>
          {filteredItems.length}
        </Text>
      </View>

      {filteredItems.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons
            name="search-outline"
            size={54}
            color={Theme.colors.textMuted}
          />

          <Text style={styles.emptyTitle}>
            No results found
          </Text>

          <Text style={styles.emptyText}>
            Try changing the filters or search term.
          </Text>
        </View>
      ) : (
        filteredItems.map((item) => (
          <ItemCard
            key={item.id}
            item={item}
            onPress={() =>
              router.push({
                pathname: "/(main)/details",
                params: { id: item.id },
              })
            }
          />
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
    paddingTop: 72,
    paddingBottom: 120,
  },

  title: {
    ...Theme.typography.hero,
    color: Theme.colors.text,
  },

  subtitle: {
    ...Theme.typography.body,
    color: Theme.colors.textSecondary,
    marginTop: 8,
    marginBottom: 28,
  },

  filterCard: {
    marginTop: Theme.spacing.xl,
  },

  label: {
    ...Theme.typography.caption,
    color: Theme.colors.textSecondary,
    marginBottom: 10,
    marginTop: 18,
  },

  segment: {
    flexDirection: "row",
    backgroundColor: Theme.colors.surfaceSecondary,
    borderRadius: 16,
    padding: 4,
  },

  segmentButton: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
    borderRadius: 12,
  },

  segmentActive: {
    backgroundColor: Theme.colors.primary,
  },

  segmentText: {
    ...Theme.typography.bodyMedium,
    color: Theme.colors.textSecondary,
  },

  segmentTextActive: {
    color: Theme.colors.white,
  },

  resultsHeader: {
    marginTop: 28,
    marginBottom: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  resultsTitle: {
    ...Theme.typography.heading2,
    color: Theme.colors.text,
  },

  count: {
    ...Theme.typography.bodyMedium,
    color: Theme.colors.textSecondary,
  },

  emptyState: {
    alignItems: "center",
    marginTop: 80,
    paddingHorizontal: 24,
  },

  emptyTitle: {
    ...Theme.typography.heading3,
    color: Theme.colors.text,
    marginTop: 18,
  },

  emptyText: {
    ...Theme.typography.body,
    color: Theme.colors.textSecondary,
    textAlign: "center",
    marginTop: 8,
  },
});