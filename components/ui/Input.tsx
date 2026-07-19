import { Theme } from "@/constants/theme";
import {
  StyleSheet,
  TextInput,
  View,
} from "react-native";

type InputProps = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  secureTextEntry?: boolean;
  multiline?: boolean;
};

export default function Input({
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  multiline = false,
}: InputProps) {
  return (
    <View style={styles.container}>
      <TextInput
        style={[
          styles.input,
          multiline && styles.multiline,
        ]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Theme.colors.textMuted}
        secureTextEntry={secureTextEntry}
        multiline={multiline}
        textAlignVertical={
          multiline ? "top" : "center"
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Theme.colors.surface,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    borderRadius: 16,
    paddingHorizontal: Theme.spacing.lg,

    ...Theme.shadow.small,
  },

  input: {
    height: 56,

    color: Theme.colors.text,

    ...Theme.typography.body,
  },

  multiline: {
    minHeight: 120,
    paddingTop: Theme.spacing.lg,
    paddingBottom: Theme.spacing.lg,
  },
});