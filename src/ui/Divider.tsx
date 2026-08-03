import { StyleSheet, View, type ViewStyle } from 'react-native';

import { colors } from '@/design';

export function Divider({
  style,
  color = colors.borderLight,
}: {
  style?: ViewStyle;
  color?: string;
}) {
  return <View style={[styles.line, { backgroundColor: color }, style]} />;
}

const styles = StyleSheet.create({
  line: {
    height: 1,
    width: '100%',
  },
});
