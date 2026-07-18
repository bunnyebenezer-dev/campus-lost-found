import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
} from "react-native";

import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

import Button from "@/components/ui/Button";
import Dropdown from "@/components/ui/Dropdown";
import Input from "@/components/ui/Input";
import { Theme } from "@/constants/theme";
import { Item, ItemCategory } from "@/constants/types";
import { useItems } from "@/context/ItemContext";

const categories: ItemCategory[] = [
  "Electronics",
  "ID Card",
  "Wallet",
  "Keys",
  "Bag",
  "Books",
  "Clothing",
  "Other",
];

export default function ReportScreen() {
  const { addItem } = useItems();

  const [itemName, setItemName] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] =
    useState<"Lost" | "Found">("Lost");
  const [category, setCategory] =
    useState<ItemCategory>("Electronics");

  return (
    <KeyboardAwareScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      enableOnAndroid
      extraScrollHeight={120}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>
        Report an Item
      </Text>

      <Text style={styles.description}>
        Fill in the details below to report a lost or found item.
      </Text>

      <View style={styles.spacing} />

      <Button
        title={type}
        onPress={() =>
          setType(type === "Lost" ? "Found" : "Lost")
        }
      />

      <View style={styles.spacing} />

      <Dropdown
        value={category}
        options={categories}
        onSelect={(value) =>
          setCategory(value as ItemCategory)
        }
      />

      <View style={styles.spacing} />

      <Input
        value={itemName}
        onChangeText={setItemName}
        placeholder="Item name"
      />

      <View style={styles.spacing} />

      <Input
        value={location}
        onChangeText={setLocation}
        placeholder="Location where item was lost/found"
      />

      <View style={styles.spacing} />

      <Input
        value={description}
        onChangeText={setDescription}
        placeholder="Brief description"
        multiline
      />

      <View style={styles.spacing} />

      <Button
        title="Submit Report"
        onPress={() => {
          if (!itemName || !location || !description) {
            alert("Please fill all fields");
            return;
          }

          const newItem: Item = {
            id: Date.now().toString(),
            name: itemName,
            type,
            category,
            location,
            description,
          };

          addItem(newItem);

          setItemName("");
          setLocation("");
          setDescription("");
          setType("Lost");
          setCategory("Electronics");

          alert("Report submitted");
        }}
      />
    </KeyboardAwareScrollView>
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
    flexGrow: 1,
    justifyContent: "center",
  },

  title: {
    ...Theme.typography.heading1,
    color: Theme.colors.text,
    marginBottom: Theme.spacing.sm,
  },

  description: {
    ...Theme.typography.body,
    color: Theme.colors.textSecondary,
  },

  spacing: {
    height: Theme.spacing.md,
  },
});