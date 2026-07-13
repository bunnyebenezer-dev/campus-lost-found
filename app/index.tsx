import { Theme } from "@/constants/theme";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function OnboardingScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Find What Matters
      </Text>

      <Text style={styles.description}>
        Report lost items, upload found items,
        and securely reconnect belongings
        with their owners.
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => router.push("/(main)/home")}
      >
        <Text style={styles.buttonText}>
          Get Started
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
    justifyContent: "center",
    padding: Theme.spacing.xl,
  },

  title: {
    ...Theme.typography.heading1,
    color: Theme.colors.text,
    marginBottom: Theme.spacing.md,
  },

  description: {
    ...Theme.typography.body,
    color: Theme.colors.textSecondary,
    marginBottom: Theme.spacing.xxl,
  },

  button: {
    backgroundColor: Theme.colors.primary,
    paddingVertical: Theme.spacing.md,
    borderRadius: Theme.radius.medium,
    alignItems: "center",
  },

  buttonText: {
    ...Theme.typography.button,
    color: Theme.colors.white,
  },
});