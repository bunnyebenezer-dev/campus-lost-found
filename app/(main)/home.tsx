import { router } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import ItemCard from "@/components/items/ItemCard";
import { Theme } from "@/constants/theme";
import { useItems } from "@/context/ItemContext";

export default function HomeScreen() {
  const { items } = useItems();

  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good Morning"
      : hour < 18
      ? "Good Afternoon"
      : "Good Evening";

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.greeting}>
        {greeting}
      </Text>

      <Text style={styles.title}>
        Lost & Found
      </Text>

      <Text style={styles.subtitle}>
        Helping the KNUST community recover belongings.
      </Text>

      <TouchableOpacity
        style={styles.searchCard}
        activeOpacity={0.8}
        onPress={() => router.push("/(main)/search")}
      >
        <Ionicons
          name="search"
          size={20}
          color={Theme.colors.textMuted}
        />

        <Text style={styles.searchText}>
          Search lost or found items
        </Text>
      </TouchableOpacity>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          Recent Reports
        </Text>

        <Text style={styles.count}>
          {items.length}
        </Text>
      </View>

      {items.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons
            name="file-tray-outline"
            size={48}
            color={Theme.colors.textMuted}
          />

          <Text style={styles.emptyTitle}>
            Nothing here yet
          </Text>

          <Text style={styles.emptyText}>
            Report a lost or found item to help someone on campus.
          </Text>
        </View>
      ) : (
        items.map((item) => (
          <ItemCard
            key={item.id}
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

  greeting: {
    ...Theme.typography.caption,
    color: Theme.colors.primary,
    marginBottom: 6,
  },

  title: {
    ...Theme.typography.hero,
    color: Theme.colors.text,
  },

  subtitle: {
    ...Theme.typography.body,
    color: Theme.colors.textSecondary,
    marginTop: Theme.spacing.sm,
    marginBottom: Theme.spacing.xxl,
    maxWidth: "90%",
  },

  searchCard: {
    flexDirection: "row",
    alignItems: "center",

    backgroundColor: Theme.colors.surface,

    borderRadius: 18,

    paddingVertical: 18,
    paddingHorizontal: 18,

    borderWidth: 1,
    borderColor: Theme.colors.border,

    marginBottom: Theme.spacing.xxxl,
  },

  searchText: {
    marginLeft: 12,

    ...Theme.typography.body,

    color: Theme.colors.textMuted,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    marginBottom: Theme.spacing.lg,
  },

  sectionTitle: {
    ...Theme.typography.heading2,
    color: Theme.colors.text,
  },

  count: {
    backgroundColor: Theme.colors.surfaceSecondary,

    paddingHorizontal: 12,
    paddingVertical: 6,

    borderRadius: 999,

    color: Theme.colors.textSecondary,

    fontWeight: "700",
  },

  emptyContainer: {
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

    marginTop: 10,
  },
});