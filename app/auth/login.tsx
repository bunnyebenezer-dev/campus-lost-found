import { router } from "expo-router";
import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
} from "react-native";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { Theme } from "@/constants/theme";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Welcome Back
      </Text>

      <Text style={styles.subtitle}>
        Login to continue finding your lost items.
      </Text>

      <Input
        value={email}
        onChangeText={setEmail}
        placeholder="Email address"
      />

      <View style={styles.spacing} />

      <Input
        value={password}
        onChangeText={setPassword}
        placeholder="Password"
        secureTextEntry
      />

      <View style={styles.spacingLarge} />

      <Button
        title="Login"
        onPress={() => {}}
      />

      <Text
        style={styles.link}
        onPress={() => router.push("/auth/register")}
      >
        Don't have an account? Register
      </Text>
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

  subtitle: {
    ...Theme.typography.body,
    color: Theme.colors.textSecondary,
    marginBottom: Theme.spacing.xl,
  },

  spacing: {
    height: Theme.spacing.md,
  },

  spacingLarge: {
    height: Theme.spacing.xl,
  },

  link: {
    ...Theme.typography.body,
    color: Theme.colors.primary,
    textAlign: "center",
    marginTop: Theme.spacing.lg,
  },
});