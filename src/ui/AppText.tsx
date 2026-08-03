import type { ReactNode } from 'react';
import { StyleSheet, Text, type TextProps, type TextStyle } from 'react-native';

import { colors, fontFamily, fontSize, wordmarkStyle } from '@/design';

type Variant =
  | 'wordmark'
  | 'display'
  | 'heading'
  | 'title'
  | 'subtitle'
  | 'body'
  | 'label'
  | 'caption'
  | 'micro';

const VARIANT_STYLE: Record<Variant, TextStyle> = {
  wordmark: { ...wordmarkStyle, fontSize: fontSize.wordmark, color: colors.white },
  display: {
    fontFamily: fontFamily.extraBold,
    fontSize: fontSize.display,
    color: colors.textPrimary,
  },
  heading: { fontFamily: fontFamily.extraBold, fontSize: fontSize.xl, color: colors.textPrimary },
  title: { fontFamily: fontFamily.extraBold, fontSize: fontSize.xxl, color: colors.textPrimary },
  subtitle: { fontFamily: fontFamily.medium, fontSize: fontSize.xs, color: colors.textSecondary },
  body: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: colors.textPrimary },
  label: { fontFamily: fontFamily.bold, fontSize: fontSize.sm, color: colors.textPrimary },
  caption: { fontFamily: fontFamily.medium, fontSize: fontSize.tiny, color: colors.textMuted },
  micro: { fontFamily: fontFamily.bold, fontSize: fontSize.micro, color: colors.textMuted },
};

export interface AppTextProps extends TextProps {
  variant?: Variant;
  color?: string;
  children?: ReactNode;
}

export function AppText({ variant = 'body', color, style, children, ...rest }: AppTextProps) {
  return (
    <Text style={[styles.base, VARIANT_STYLE[variant], color ? { color } : null, style]} {...rest}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: {
    includeFontPadding: false,
  },
});
