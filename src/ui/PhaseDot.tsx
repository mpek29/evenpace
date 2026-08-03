import { StyleSheet, View } from 'react-native';

import { AppText } from './AppText';

export function PhaseDot({ color, label }: { color: string; label?: string }) {
  return (
    <View style={styles.row}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      {label ? <AppText variant="label">{label}</AppText> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
