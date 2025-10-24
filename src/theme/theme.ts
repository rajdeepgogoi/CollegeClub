import { MD3LightTheme } from 'react-native-paper';
import colors from './colors';

export const appTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: colors.primary,
    secondary: colors.accent,
    background: colors.background,
    surface: colors.surface,
    text: colors.textPrimary,
  },
  roundness: 12,
  animation: { scale: 1.0 },
};
