import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

import Button from "@/components/ui/Button";
import Dropdown from "@/components/ui/Dropdown";
import ImagePicker from "@/components/ui/ImagePicker";
import Input from "@/components/ui/Input";
import Toast from "@/components/ui/Toast";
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
  const [image, setImage] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
const [toastMessage, setToastMessage] = useState("");
  const [type, setType] = useState<"Lost" | "Found">("Lost");
  const [category, setCategory] =
    useState<ItemCategory>("Electronics");

  const submit = () => {
    if (!itemName || !location || !description) {
      setToastMessage("Please fill in all fields.");
setToastVisible(true);

setTimeout(() => {
  setToastVisible(false);
}, 2500);

return;
    }

   const newItem: Item = {
  id: Date.now().toString(),
  name: itemName,
  type,
  category,
  location,
  description,
  image,
  dateCreated: new Date().toISOString(),
};

    addItem(newItem);

    setItemName("");
    setLocation("");
    setDescription("");
    setImage("");
    setType("Lost");
    setCategory("Electronics");

    setToastMessage("Report submitted successfully!");
setToastVisible(true);

setTimeout(() => {
  setToastVisible(false);
}, 2500);
  };

  return (
    <KeyboardAwareScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      enableOnAndroid
      extraScrollHeight={120}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>
        Report Item
      </Text>

      <Text style={styles.subtitle}>
        Help reunite belongings with their owner.
      </Text>

      <Text style={styles.label}>
        What happened?
      </Text>

      <View style={styles.segment}>
        <Pressable
          onPress={() => setType("Lost")}
          style={[
            styles.segmentButton,
            type === "Lost" && styles.segmentActive,
          ]}
        >
          <Text
            style={[
              styles.segmentText,
              type === "Lost" &&
                styles.segmentTextActive,
            ]}
          >
            Lost
          </Text>
        </Pressable>

        <Pressable
          onPress={() => setType("Found")}
          style={[
            styles.segmentButton,
            type === "Found" && styles.segmentActive,
          ]}
        >
          <Text
            style={[
              styles.segmentText,
              type === "Found" &&
                styles.segmentTextActive,
            ]}
          >
            Found
          </Text>
        </Pressable>
      </View>

      <Text style={styles.label}>
        Category
      </Text>

      <Dropdown
        value={category}
        options={categories}
        onSelect={(value) =>
          setCategory(value as ItemCategory)
        }
      />

      <Text style={styles.label}>
        Item Name
      </Text>

      <Input
        value={itemName}
        onChangeText={setItemName}
        placeholder="e.g. HP EliteBook"
      />

      <Text style={styles.label}>
        Location
      </Text>

      <Input
        value={location}
        onChangeText={setLocation}
        placeholder="Where was it lost or found?"
      />

      <Text style={styles.label}>
        Description
      </Text>

      <Input
        value={description}
        onChangeText={setDescription}
        placeholder="Describe the item..."
        multiline
      />

      <View style={{ height: 32 }} />

        <Text style={styles.label}>
  Photo
</Text>

<ImagePicker
  image={image}
  onChange={setImage}
/>

<View style={styles.spacing} />

      <Button
        title="Submit Report"
        onPress={submit}
      />

        <Toast
  visible={toastVisible}
  message={toastMessage}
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
    marginBottom: 32,
  },

  label: {
    ...Theme.typography.caption,
    color: Theme.colors.textSecondary,
    marginBottom: 10,
    marginTop: 22,
  },

  segment: {
    flexDirection: "row",
    backgroundColor: Theme.colors.surfaceSecondary,
    borderRadius: 16,
    padding: 4,
  },

  segmentButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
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

  spacing: {
  height: Theme.spacing.md,
},

});