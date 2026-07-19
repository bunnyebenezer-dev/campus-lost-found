import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

import { Theme } from "@/constants/theme";

export default function MainLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarShowLabel: true,

        tabBarActiveTintColor: Theme.colors.primary,
        tabBarInactiveTintColor:
          Theme.colors.textSecondary,

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
          marginBottom: 4,
        },

        tabBarStyle: {
          position: "absolute",

          left: 20,
          right: 20,
          bottom: 20,

          height: 72,

          borderRadius: 22,

          backgroundColor: Theme.colors.white,

          borderTopWidth: 0,

          ...Theme.shadow.medium,
        },

        tabBarItemStyle: {
          paddingTop: 8,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",

          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={
                focused
                  ? "home"
                  : "home-outline"
              }
              color={color}
              size={24}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="search"
        options={{
          title: "Search",

          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={
                focused
                  ? "search"
                  : "search-outline"
              }
              color={color}
              size={24}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="report"
        options={{
          title: "Report",

          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={
                focused
                  ? "add-circle"
                  : "add-circle-outline"
              }
              color={color}
              size={28}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",

          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={
                focused
                  ? "person"
                  : "person-outline"
              }
              color={color}
              size={24}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="details"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}