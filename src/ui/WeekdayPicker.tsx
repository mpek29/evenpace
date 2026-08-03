import { Pressable, StyleSheet, View } from 'react-native';

import { colors, fontFamily, fontSize } from '@/design';

import { AppText } from './AppText';

/** Monday-first, matching the calendar header row and the wizard's rhythm step. */
const WEEK: readonly { day: number; letter: string }[] = [
  { day: 1, letter: 'L' },
  { day: 2, letter: 'M' },
  { day: 3, letter: 'M' },
  { day: 4, letter: 'J' },
  { day: 5, letter: 'V' },
  { day: 6, letter: 'S' },
  { day: 0, letter: 'D' },
];

export function WeekdayPicker({
  selected,
  onToggle,
}: {
  selected: readonly number[];
  onToggle: (day: number) => void;
}) {
  return (
    <View style={styles.row}>
      {WEEK.map(({ day, letter }) => {
        const active = selected.includes(day);
        return (
          <Pressable
            key={day}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: active }}
            onPress={() => onToggle(day)}
            style={[styles.cell, { borderColor: active ? colors.ink : colors.border }]}
          >
            <AppText style={styles.label}>{letter}</AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 4,
  },
  cell: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderWidth: 2,
  },
  label: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.tiny,
  },
});
