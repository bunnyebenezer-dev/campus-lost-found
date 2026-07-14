import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
} from "react-native";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { Theme } from "@/constants/theme";

export default function ReportScreen() {
  const [itemName, setItemName] = useState("");
const [location, setLocation] = useState("");
const [description, setDescription] = useState("");
const [type, setType] = useState<"Lost" | "Found">("Lost");
  return (
    <View style={styles.container}>
  <Text style={styles.title}>
    Report an Item
  </Text>

  <Text style={styles.description}>
    Fill in the details below to report a lost or found item.
  </Text>

<Button
  title={type}
  onPress={() =>
    setType(type === "Lost" ? "Found" : "Lost")
  }
/>

      <Input
  value={itemName}
  onChangeText={setItemName}
  placeholder="Item name"
/>

<Input
  value={location}
  onChangeText={setLocation}
  placeholder="Location where item was lost/found"
/>

<Input
  value={description}
  onChangeText={setDescription}
  placeholder="Brief description"
 />

 <Button
  title="Submit Report"
  onPress={() => {
    if (!itemName || !location || !description) {
      alert("Please fill all fields");
      return;
    }

    alert("Report submitted");
  }}
/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
    padding: Theme.spacing.xl,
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
});