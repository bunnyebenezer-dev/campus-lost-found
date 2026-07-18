import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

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
  return (
    <Pressable onPress={onPress}>
      <Card>
        <View style={styles.header}>
          <Text style={styles.name}>
            {item.name}
          </Text>

          <Text
            style={[
              styles.status,
              item.type === "Lost"
                ? styles.lost
                : styles.found,
            ]}
          >
            {item.type}
          </Text>
        </View>

        <Text style={styles.details}>
          Category: {item.category}
        </Text>

        <Text style={styles.details}>
          Location: {item.location}
        </Text>

        <Text style={styles.details}>
          Description: {item.description}
        </Text>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Theme.spacing.sm,
  },

  name: {
    ...Theme.typography.heading3,
    color: Theme.colors.text,
  },

  status: {
    ...Theme.typography.caption,
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: Theme.radius.small,
  },

  lost: {
    color: Theme.colors.error,
  },

  found: {
    color: Theme.colors.found,
  },

  details: {
    ...Theme.typography.body,
    color: Theme.colors.textSecondary,
    marginTop: 4,
  },
});