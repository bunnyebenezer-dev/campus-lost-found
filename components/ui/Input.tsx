import { Theme } from "@/constants/theme";
import {
  StyleSheet,
  TextInput,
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
    <TextInput
      style={[
        styles.input,
        multiline && styles.multiline,
      ]}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={Theme.colors.textSecondary}
      secureTextEntry={secureTextEntry}
      multiline={multiline}
      textAlignVertical={
        multiline ? "top" : "center"
      }
      returnKeyType={
        multiline ? "default" : "next"
      }
      blurOnSubmit={!multiline}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: Theme.colors.surface,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
    borderRadius: Theme.radius.medium,
    ...Theme.typography.body,
    color: Theme.colors.text,
  },

  multiline: {
    minHeight: 100,
  },
});