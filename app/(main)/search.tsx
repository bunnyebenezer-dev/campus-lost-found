import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { router } from "expo-router";
import { useState } from "react";

import ItemCard from "@/components/items/ItemCard";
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

const statuses = [
  "All",
  "Lost",
  "Found",
];

export default function SearchScreen() {
  const { items } = useItems();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [category, setCategory] = useState("All");

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.name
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
    >
      <Text style={styles.title}>
        Search Items
      </Text>

      <Input
        value={search}
        onChangeText={setSearch}
        placeholder="Search item name..."
      />

      <View style={styles.spacing} />

      <Text style={styles.label}>
  Status
</Text>

<Dropdown
  value={status}
  options={statuses}
  onSelect={setStatus}
/>

<View style={styles.spacing} />

<Text style={styles.label}>
  Category
</Text>

<Dropdown
  value={category}
  options={categories}
  onSelect={setCategory}
/>

      <View style={styles.spacing} />

      {filteredItems.length === 0 ? (
        <Text style={styles.empty}>
          No matching items found.
        </Text>
      ) : (
        filteredItems.map((item) => (
          <View
            key={item.id}
            style={styles.cardSpacing}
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
  },

  title: {
    ...Theme.typography.heading1,
    color: Theme.colors.text,
    marginBottom: Theme.spacing.lg,
  },

  empty: {
    ...Theme.typography.body,
    color: Theme.colors.textSecondary,
    textAlign: "center",
  },

  spacing: {
    height: Theme.spacing.md,
  },

  cardSpacing: {
    marginBottom: Theme.spacing.md,
  },

label: {
  ...Theme.typography.body,
  color: Theme.colors.text,
  marginBottom: 6,
},

});