import { TextStyle } from "react-native";

export const Typography: Record<string, TextStyle> = {
  hero: {
    fontSize: 34,
    fontWeight: "700",
    lineHeight: 42,
    letterSpacing: -0.8,
  },

  heading1: {
    fontSize: 28,
    fontWeight: "700",
    lineHeight: 36,
    letterSpacing: -0.5,
  },

  heading2: {
    fontSize: 22,
    fontWeight: "700",
    lineHeight: 30,
    letterSpacing: -0.3,
  },

  heading3: {
    fontSize: 18,
    fontWeight: "600",
    lineHeight: 26,
  },

  bodyLarge: {
    fontSize: 17,
    fontWeight: "400",
    lineHeight: 26,
  },

  body: {
    fontSize: 15,
    fontWeight: "400",
    lineHeight: 24,
  },

  bodyMedium: {
    fontSize: 15,
    fontWeight: "500",
    lineHeight: 24,
  },

  caption: {
    fontSize: 13,
    fontWeight: "500",
    lineHeight: 18,
  },

  overline: {
    fontSize: 11,
    fontWeight: "700",
    lineHeight: 16,
    letterSpacing: 1,
    textTransform: "uppercase",
  },

  button: {
    fontSize: 16,
    fontWeight: "600",
    lineHeight: 22,
  },
};