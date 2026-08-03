import { StyleSheet, View, type ViewStyle } from 'react-native';

import { colors, fontFamily, fontSize, radius } from '@/design';

import { AppText } from './AppText';

export function PillBadge({
  label,
  tone = 'light',
  style,
}: {
  label: string;
  tone?: 'light' | 'dark';
  style?: ViewStyle;
}) {
  return (
    <View style={[styles.base, tone === 'dark' ? styles.dark : styles.light, style]}>
      <AppText style={[styles.label, { color: tone === 'dark' ? colors.white : colors.ink }]}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.pill,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  light: {
    backgroundColor: colors.white,
  },
  dark: {
    backgroundColor: colors.ink,
  },
  label: {
    fontFamily: fontFamily.extraBold,
    fontSize: fontSize.xs,
  },
});
