import Card from "@/components/ui/Card";
import { Theme } from "@/constants/theme";
import {
    StyleSheet,
    Text,
    View,
} from "react-native";

type ItemCardProps = {
  name: string;
  category: string;
  status: "Lost" | "Found";
  location: string;
};

export default function ItemCard({
  name,
  category,
  status,
  location,
}: ItemCardProps) {
  return (
    <Card>
      <View style={styles.header}>
        <Text style={styles.name}>
          {name}
        </Text>

        <Text
          style={[
            styles.status,
            status === "Lost"
              ? styles.lost
              : styles.found,
          ]}
        >
          {status}
        </Text>
      </View>

      <Text style={styles.details}>
        Category: {category}
      </Text>

      <Text style={styles.details}>
        Location: {location}
      </Text>
    </Card>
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