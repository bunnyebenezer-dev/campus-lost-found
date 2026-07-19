import { Ionicons } from "@expo/vector-icons";
import * as ExpoImagePicker from "expo-image-picker";
import {
    Image,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { Theme } from "@/constants/theme";

type Props = {
  image?: string;
  onChange: (uri: string) => void;
};

export default function ImagePicker({
  image,
  onChange,
}: Props) {
  const pickImage = async () => {
    const permission =
      await ExpoImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      alert("Gallery permission is required.");
      return;
    }

    const result =
      await ExpoImagePicker.launchImageLibraryAsync({
        mediaTypes:
          ExpoImagePicker.MediaTypeOptions.Images,
        quality: 0.8,
        allowsEditing: true,
        aspect: [4, 3],
      });

    if (!result.canceled) {
      onChange(result.assets[0].uri);
    }
  };

  return (
    <Pressable
      style={styles.container}
      onPress={pickImage}
    >
      {image ? (
        <Image
          source={{ uri: image }}
          style={styles.image}
        />
      ) : (
        <View style={styles.placeholder}>
          <Ionicons
            name="camera-outline"
            size={36}
            color={Theme.colors.primary}
          />

          <Text style={styles.title}>
            Add Photo
          </Text>

          <Text style={styles.subtitle}>
            Tap to choose an image
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: Theme.colors.border,
    borderRadius: Theme.radius.large,
    backgroundColor: Theme.colors.surface,
    overflow: "hidden",
    marginTop: Theme.spacing.sm,
  },

  placeholder: {
    height: 220,
    justifyContent: "center",
    alignItems: "center",
    padding: Theme.spacing.xl,
  },

  image: {
    width: "100%",
    height: 220,
  },

  title: {
    ...Theme.typography.heading3,
    color: Theme.colors.text,
    marginTop: 16,
  },

  subtitle: {
    ...Theme.typography.body,
    color: Theme.colors.textSecondary,
    marginTop: 6,
    textAlign: "center",
  },
});