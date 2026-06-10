import { Platform } from "react-native";

export const spacing = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 20,
  xl: 28,
  xxl: 36,
  xxxl: 56,
};

export const typeScale = {
  caption: 13,
  body: 16,
  title: 24,
  display: 32,
};

export const layout = {
  radiusCard: 24,
  radiusHero: 32,
};

export const shadows = {
  soft: Platform.select({
    ios: {
      shadowColor: "#2C1A07",
      shadowOpacity: 0.12,
      shadowRadius: 18,
      shadowOffset: { width: 0, height: 10 },
    },
    android: {
      elevation: 6,
    },
    default: {},
  }),
  strong: Platform.select({
    ios: {
      shadowColor: "#2C1A07",
      shadowOpacity: 0.2,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 8 },
    },
    android: {
      elevation: 10,
    },
    default: {},
  }),
};
