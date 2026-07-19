import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import {
  router,
  useLocalSearchParams,
} from "expo-router";

import { Ionicons } from "@expo/vector-icons";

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
      <View style={styles.notFound}>
        <Text style={styles.notFoundTitle}>
          Item not found
        </Text>

        <Button
          title="Go Back"
          onPress={() => router.back()}
        />
      </View>
    );
  }

  const isLost = item.type === "Lost";

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Button
        title="← Back"
        onPress={() => router.back()}
      />

      {item.image ? (
        <Image
          source={{ uri: item.image }}
          style={styles.image}
        />
      ) : (
        <View style={styles.placeholder}>
          <Ionicons
            name="image-outline"
            size={60}
            color={Theme.colors.textSecondary}
          />
        </View>
      )}

      <View style={styles.header}>
        <View>
          <Text style={styles.title}>
            {item.name}
          </Text>

          <Text style={styles.category}>
            {item.category}
          </Text>
        </View>

        <View
          style={[
            styles.badge,
            isLost
              ? styles.lost
              : styles.found,
          ]}
        >
          <Text style={styles.badgeText}>
            {item.type}
          </Text>
        </View>
      </View>

      <Card style={styles.card}>
        <Text style={styles.section}>
          Details
        </Text>

        <View style={styles.infoRow}>
          <Ionicons
            name="location-outline"
            size={18}
            color={Theme.colors.textSecondary}
          />
          <Text style={styles.info}>
            {item.location}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Ionicons
            name="calendar-outline"
            size={18}
            color={Theme.colors.textSecondary}
          />
          <Text style={styles.info}>
            {new Date(
              item.dateCreated
            ).toLocaleDateString()}
          </Text>
        </View>
      </Card>

      <Card style={styles.card}>
        <Text style={styles.section}>
          Description
        </Text>

        <Text style={styles.description}>
          {item.description}
        </Text>
      </Card>

      <View style={{ height: 32 }} />

      <Button
        title="Contact Finder / Owner"
        onPress={() =>
          alert("Coming soon")
        }
      />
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

  notFound: {
    flex: 1,
    justifyContent: "center",
    padding: Theme.spacing.xl,
    backgroundColor: Theme.colors.background,
  },

  notFoundTitle: {
    ...Theme.typography.heading2,
    color: Theme.colors.text,
    textAlign: "center",
    marginBottom: Theme.spacing.xl,
  },

  image: {
    width: "100%",
    height: 240,
    borderRadius: Theme.radius.large,
    marginTop: 24,
  },

  placeholder: {
    height: 240,
    borderRadius: Theme.radius.large,
    backgroundColor: Theme.colors.surface,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 24,
  },

  header: {
    marginTop: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  title: {
    ...Theme.typography.hero,
    color: Theme.colors.text,
  },

  category: {
    ...Theme.typography.body,
    color: Theme.colors.textSecondary,
    marginTop: 6,
  },

  badge: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },

  badgeText: {
    color: Theme.colors.white,
    ...Theme.typography.bodyMedium,
  },

  lost: {
    backgroundColor: Theme.colors.lost,
  },

  found: {
    backgroundColor: Theme.colors.found,
  },

  card: {
    marginTop: 24,
  },

  section: {
    ...Theme.typography.heading3,
    color: Theme.colors.text,
    marginBottom: Theme.spacing.md,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Theme.spacing.md,
  },

  info: {
    marginLeft: Theme.spacing.sm,
    ...Theme.typography.body,
    color: Theme.colors.textSecondary,
  },

  description: {
    ...Theme.typography.body,
    color: Theme.colors.textSecondary,
    lineHeight: 26,
  },
});