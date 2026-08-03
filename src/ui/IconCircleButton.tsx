import type { ComponentType } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { colors } from '@/design';
import type { LucideProps } from 'lucide-react-native';

export interface IconCircleButtonProps {
  icon: ComponentType<LucideProps>;
  onPress?: () => void;
  size?: number;
  tone?: 'ink' | 'white' | 'translucent';
  accessibilityLabel: string;
}

const TONE_BACKGROUND: Record<NonNullable<IconCircleButtonProps['tone']>, string> = {
  ink: colors.ink,
  white: colors.white,
  translucent: 'rgba(255,255,255,0.25)',
};

const TONE_ICON_COLOR: Record<NonNullable<IconCircleButtonProps['tone']>, string> = {
  ink: colors.white,
  white: colors.ink,
  translucent: colors.white,
};

export function IconCircleButton({
  icon: Icon,
  onPress,
  size = 32,
  tone = 'ink',
  accessibilityLabel,
}: IconCircleButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={[
        styles.base,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: TONE_BACKGROUND[tone],
        },
      ]}
    >
      <Icon size={size * 0.44} color={TONE_ICON_COLOR[tone]} strokeWidth={2.5} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
