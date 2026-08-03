import { Pressable, StyleSheet, View } from 'react-native';

import { colors, spacing } from '@/design';
import { BackIcon } from '@/icons';

import { AppText } from './AppText';
import { Divider } from './Divider';

export function ScreenHeader({ title, onBack }: { title: string; onBack: () => void }) {
  return (
    <View>
      <View style={styles.row}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Retour"
          onPress={onBack}
          hitSlop={8}
        >
          <BackIcon size={20} color={colors.ink} />
        </Pressable>
        <AppText variant="heading" style={styles.title}>
          {title}
        </AppText>
      </View>
      <Divider />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.base,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
  },
  title: {
    fontSize: 14,
  },
});
