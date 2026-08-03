import { Pressable, StyleSheet, View } from 'react-native';

import { colors, spacing } from '@/design';
import { RowChevronIcon } from '@/icons';

import { AppText } from './AppText';

export function ListRow({
  title,
  subtitle,
  onPress,
  showChevron = true,
}: {
  title: string;
  subtitle?: string;
  onPress?: () => void;
  showChevron?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={styles.row}
      accessibilityRole={onPress ? 'button' : undefined}
    >
      <View>
        <AppText variant="label">{title}</AppText>
        {subtitle ? (
          <AppText variant="caption" style={styles.subtitle}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {showChevron && <RowChevronIcon size={16} color={colors.textFaint} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  subtitle: {
    marginTop: 2,
  },
});
