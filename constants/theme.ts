import { Colors } from "./colors";
import { Spacing } from "./spacing";
import { Typography } from "./typography";

export const Theme = {
  colors: Colors,
  spacing: Spacing,
  typography: Typography,

  radius: {
    small: 8,
    medium: 12,
    large: 16,
  },

  shadow: {
    small: {
      shadowColor: "#000000",
      shadowOpacity: 0.08,
      shadowRadius: 4,
      elevation: 2,
    },

    medium: {
      shadowColor: "#000000",
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 4,
    },
  },
};