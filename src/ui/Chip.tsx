import { Pressable, StyleSheet } from 'react-native';

import { colors, fontFamily, fontSize, radius, spacing } from '@/design';

import { AppText } from './AppText';

export function Chip({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.base, { borderColor: selected ? colors.ink : colors.border }]}
    >
      <AppText style={styles.label}>{label}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
    borderRadius: radius.card,
    borderWidth: 2,
  },
  label: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.sm,
  },
});
