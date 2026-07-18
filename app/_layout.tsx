import { Stack } from "expo-router";

import { ItemProvider } from "@/context/ItemContext";

export default function RootLayout() {
  return (
    <ItemProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "fade",
        }}
      />
    </ItemProvider>
  );
}