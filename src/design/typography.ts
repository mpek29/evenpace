/**
 * Poppins is loaded via `@expo-google-fonts/poppins` (see `src/platform/fonts.ts`).
 * These family names match what that package registers with `expo-font`.
 */
export const fontFamily = {
  regular: 'Poppins_400Regular',
  medium: 'Poppins_500Medium',
  semiBold: 'Poppins_600SemiBold',
  bold: 'Poppins_700Bold',
  extraBold: 'Poppins_800ExtraBold',
} as const;

/**
 * The wordmark treatment ("EVENPACE") is exact and appears on splash, login
 * and the app icon: 800 weight, italic, an 8° forward skew for motion.
 * React Native fakes italic+skew by composing `fontStyle` with a `transform`.
 */
export const wordmarkStyle = {
  fontFamily: fontFamily.extraBold,
  fontStyle: 'italic' as const,
  transform: [{ skewX: '-8deg' }],
};

/**
 * Sizes below 11px only ever appear in the design gallery's scaled-down
 * frames; nothing in the real app renders body copy smaller than that.
 */
export const fontSize = {
  micro: 9,
  tiny: 10,
  xs: 11,
  sm: 12,
  base: 13,
  md: 14,
  lg: 15,
  xl: 17,
  xxl: 19,
  display: 22,
  hero: 26,
  wordmark: 34,
} as const;
