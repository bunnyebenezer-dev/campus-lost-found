import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import Card from "@/components/ui/Card";
import { Theme } from "@/constants/theme";
import { Item } from "@/constants/types";

type ItemCardProps = {
  item: Item;
  onPress?: () => void;
};

export default function ItemCard({
  item,
  onPress,
}: ItemCardProps) {
  const isLost = item.type === "Lost";

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        pressed && styles.pressed,
      ]}
    >
      <Card style={styles.card}>
        {item.image ? (
          <Image
            source={{ uri: item.image }}
            style={styles.image}
          />
        ) : (
          <View style={styles.placeholder}>
            <Ionicons
              name="image-outline"
              size={42}
              color={Theme.colors.textSecondary}
            />
          </View>
        )}

        <View style={styles.content}>
          <View style={styles.header}>
            <Text
              numberOfLines={1}
              style={styles.title}
            >
              {item.name}
            </Text>

            <View
              style={[
                styles.badge,
                isLost
                  ? styles.lostBadge
                  : styles.foundBadge,
              ]}
            >
              <Text
                style={[
                  styles.badgeText,
                  isLost
                    ? styles.lostText
                    : styles.foundText,
                ]}
              >
                {item.type}
              </Text>
            </View>
          </View>

          <Text style={styles.category}>
            {item.category}
          </Text>

          <View style={styles.infoRow}>
            <Ionicons
              name="location-outline"
              size={16}
              color={Theme.colors.textSecondary}
            />

            <Text
              numberOfLines={1}
              style={styles.info}
            >
              {item.location}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons
              name="calendar-outline"
              size={16}
              color={Theme.colors.textSecondary}
            />

            <Text style={styles.info}>
              {new Date(
                item.dateCreated
              ).toLocaleDateString()}
            </Text>
          </View>
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.95,
    transform: [{ scale: 0.98 }],
  },

  card: {
    padding: 0,
    overflow: "hidden",
    marginBottom: Theme.spacing.lg,
  },

  image: {
    width: "100%",
    height: 190,
  },

  placeholder: {
    height: 190,
    backgroundColor: Theme.colors.surface,
    justifyContent: "center",
    alignItems: "center",
  },

  content: {
    padding: Theme.spacing.lg,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  title: {
    flex: 1,
    marginRight: Theme.spacing.md,
    ...Theme.typography.heading3,
    color: Theme.colors.text,
  },

  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },

  badgeText: {
    ...Theme.typography.caption,
    fontWeight: "700",
  },

  lostBadge: {
    backgroundColor: Theme.colors.lostBackground,
  },

  foundBadge: {
    backgroundColor: Theme.colors.foundBackground,
  },

  lostText: {
    color: Theme.colors.lost,
  },

  foundText: {
    color: Theme.colors.found,
  },

  category: {
    ...Theme.typography.bodyMedium,
    color: Theme.colors.textSecondary,
    marginTop: Theme.spacing.sm,
    marginBottom: Theme.spacing.lg,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Theme.spacing.sm,
  },

  info: {
    flex: 1,
    marginLeft: Theme.spacing.sm,
    ...Theme.typography.body,
    color: Theme.colors.textSecondary,
  },
});