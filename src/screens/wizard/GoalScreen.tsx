import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { colors, spacing } from '@/design';
import { AppText, ImageSlot, StepCrumb } from '@/ui';
import type { WizardStackParamList } from '@/navigation/types';
import { OBJECTIF_GROUP_INDEX, WIZARD_GROUPS } from './wizard-groups';

type Props = NativeStackScreenProps<WizardStackParamList, 'Goal'>;

interface GoalOption {
  id: string;
  label: string;
  placeholder: string;
}

/**
 * Only one goal exists today; the README asks for a list/carousel rather
 * than a hardcoded single option, since trail and maintien-en-forme goals
 * are coming later and should slot in without a rewrite.
 */
const GOALS: readonly GoalOption[] = [
  { id: 'road-race', label: 'Je prépare une course sur route', placeholder: 'road race runners' },
];

export function GoalScreen({ navigation }: Props) {
  return (
    <View style={styles.screen}>
      <StepCrumb
        groups={WIZARD_GROUPS}
        activeIndex={OBJECTIF_GROUP_INDEX}
        onBack={() => navigation.goBack()}
      />
      <View style={styles.header}>
        <AppText variant="heading">Quel est ton objectif ?</AppText>
      </View>
      <FlatList
        data={GOALS}
        keyExtractor={(goal) => goal.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable onPress={() => navigation.navigate('Race')}>
            <ImageSlot placeholder={item.placeholder} style={styles.card} gradient="heavy">
              <AppText variant="label" color={colors.white} style={styles.cardLabel}>
                {item.label}
              </AppText>
            </ImageSlot>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.white,
  },
  header: {
    backgroundColor: colors.cream,
    padding: spacing.xl,
  },
  list: {
    padding: spacing.lg,
    gap: spacing.lg,
  },
  card: {
    height: 78,
    borderRadius: 6,
  },
  cardLabel: {
    position: 'absolute',
    left: spacing.base,
    bottom: spacing.sm,
  },
});
