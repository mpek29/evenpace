import type { ComponentType } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { LucideProps } from 'lucide-react-native';

import { colors } from '@/design';
import { BackIcon } from '@/icons';

export interface StepCrumbGroup {
  icon: ComponentType<LucideProps>;
}

export interface StepCrumbProps {
  groups: readonly StepCrumbGroup[];
  activeIndex: number;
  onBack?: () => void;
}

/**
 * The wizard's top bar: a back arrow plus one circle per step-group, the
 * active group's icon filled black and the rest light gray.
 */
export function StepCrumb({ groups, activeIndex, onBack }: StepCrumbProps) {
  return (
    <View style={styles.row}>
      {onBack ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Retour"
          onPress={onBack}
          style={styles.back}
        >
          <BackIcon size={20} color={colors.ink} />
        </Pressable>
      ) : (
        <View style={styles.back} />
      )}
      <View style={styles.groups}>
        {groups.map((group, index) => {
          const Icon = group.icon;
          const active = index === activeIndex;
          return (
            <View
              key={index}
              style={[styles.circle, { backgroundColor: active ? colors.ink : colors.borderLight }]}
            >
              <Icon size={13} color={active ? colors.white : colors.textFaint} strokeWidth={2} />
            </View>
          );
        })}
      </View>
      <View style={styles.back} />
    </View>
  );
}

const CIRCLE = 26;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  back: {
    width: 26,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  groups: {
    flexDirection: 'row',
    gap: 8,
  },
  circle: {
    width: CIRCLE,
    height: CIRCLE,
    borderRadius: CIRCLE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
