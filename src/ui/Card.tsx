import type { ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';

import { colors, radius, spacing } from '@/design';

export interface CardProps {
  children: ReactNode;
  style?: ViewStyle;
  tone?: 'cream' | 'white';
}

export function Card({ children, style, tone = 'cream' }: CardProps) {
  return (
    <View style={[styles.base, tone === 'cream' ? styles.cream : styles.white, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.cardLg,
    padding: spacing.xl,
  },
  cream: {
    backgroundColor: colors.cream,
  },
  white: {
    backgroundColor: colors.white,
  },
});
