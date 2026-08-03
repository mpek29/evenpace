import { Pressable, StyleSheet, View } from 'react-native';

import { addDays, formatFullDate } from '@/core';
import { colors, fontFamily, fontSize, spacing } from '@/design';
import { AppText } from '@/ui';

/** A bordered row showing a date with ‹ › steppers, in place of a native date picker. */
export function DateStepper({
  date,
  onChange,
  stepDays = 1,
}: {
  date: Date;
  onChange: (date: Date) => void;
  stepDays?: number;
}) {
  return (
    <View style={styles.row}>
      <Pressable
        accessibilityLabel="Date précédente"
        hitSlop={8}
        onPress={() => onChange(addDays(date, -stepDays))}
      >
        <AppText style={styles.arrow}>‹</AppText>
      </Pressable>
      <AppText variant="body">{formatFullDate(date)}</AppText>
      <Pressable
        accessibilityLabel="Date suivante"
        hitSlop={8}
        onPress={() => onChange(addDays(date, stepDays))}
      >
        <AppText style={styles.arrow}>›</AppText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: colors.textFaint,
    borderRadius: 6,
    paddingVertical: spacing.base,
    paddingHorizontal: spacing.lg,
  },
  arrow: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.lg,
    color: colors.ink,
    paddingHorizontal: spacing.base,
  },
});
