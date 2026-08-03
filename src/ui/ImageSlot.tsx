import type { ReactNode } from 'react';
import { StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, fontFamily, fontSize } from '@/design';

export interface ImageSlotProps {
  /**
   * Art-direction brief for the real photo that belongs here, e.g. "trail
   * runner on a ridge, moody light" (see docs/architecture.md). Rendered as a
   * small on-image label so the placeholder stays visibly a placeholder
   * instead of quietly passing for a finished screen.
   */
  placeholder: string;
  children?: ReactNode;
  style?: ViewStyle;
  /** Gradient strength at the bottom, where headline copy usually sits. */
  gradient?: 'light' | 'heavy' | 'none';
}

const GRADIENT_STOPS: Record<NonNullable<ImageSlotProps['gradient']>, [string, string]> = {
  light: ['rgba(0,0,0,0.05)', 'rgba(0,0,0,0.4)'],
  heavy: ['rgba(0,0,0,0.1)', 'rgba(0,0,0,0.85)'],
  none: ['transparent', 'transparent'],
};

export function ImageSlot({ placeholder, children, style, gradient = 'heavy' }: ImageSlotProps) {
  return (
    <View style={[styles.base, style]}>
      <View style={styles.placeholderFill} />
      {gradient !== 'none' && (
        <LinearGradient colors={GRADIENT_STOPS[gradient]} style={StyleSheet.absoluteFill} />
      )}
      {/* Rendered before `children` so a screen's own top-right content, if any, wins the stack. */}
      <View style={styles.briefBadge} pointerEvents="none">
        <Text style={styles.briefText} numberOfLines={1}>
          {placeholder}
        </Text>
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
    backgroundColor: colors.textPrimary,
  },
  placeholderFill: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#2a2a2a',
  },
  briefBadge: {
    position: 'absolute',
    right: 6,
    top: 6,
    maxWidth: '70%',
    backgroundColor: 'rgba(0,0,0,0.55)',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  briefText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.micro,
    color: 'rgba(255,255,255,0.75)',
  },
});
