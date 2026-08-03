import { Pressable, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { FitnessLevel } from '@/core';
import { colors, spacing } from '@/design';
import { useWizardStore } from '@/state';
import { AppText, StepCrumb } from '@/ui';
import type { WizardStackParamList } from '@/navigation/types';
import { PLANNING_GROUP_INDEX, WIZARD_GROUPS } from './wizard-groups';

type Props = NativeStackScreenProps<WizardStackParamList, 'Fitness'>;

const OPTIONS: readonly { value: FitnessLevel; title: string; subtitle: string }[] = [
  { value: 'ready', title: 'A fond, A fond !', subtitle: 'Intensité à 100% dès le début' },
  {
    value: 'returning',
    title: "C'est la reprise",
    subtitle: 'Y aller crescendo les 2 premières semaines',
  },
  {
    value: 'gentle',
    title: 'Allons-y doucement',
    subtitle: 'Tranquillement pendant les 4 premières semaines',
  },
];

export function FitnessScreen({ navigation }: Props) {
  const fitnessLevel = useWizardStore((s) => s.answers.fitnessLevel);
  const setAnswer = useWizardStore((s) => s.setAnswer);

  return (
    <View style={styles.screen}>
      <StepCrumb
        groups={WIZARD_GROUPS}
        activeIndex={PLANNING_GROUP_INDEX}
        onBack={() => navigation.goBack()}
      />
      <View style={styles.header}>
        <AppText variant="heading">Es-tu en forme ?</AppText>
        <AppText variant="caption" style={styles.headerSubtitle}>
          Nous adaptons l&apos;intensité des premières semaines.
        </AppText>
      </View>
      <View style={styles.content}>
        {OPTIONS.map((option, index) => {
          const selected = fitnessLevel === option.value;
          return (
            <Pressable
              key={option.value}
              style={[styles.row, index < OPTIONS.length - 1 && styles.rowBorder]}
              onPress={() => {
                setAnswer('fitnessLevel', option.value);
                navigation.navigate('Rhythm');
              }}
            >
              <View style={[styles.radio, selected && styles.radioSelected]}>
                {selected && <View style={styles.radioDot} />}
              </View>
              <View>
                <AppText variant="label" color={selected ? colors.textPrimary : colors.textFaint}>
                  {option.title}
                </AppText>
                <AppText variant="caption" color={selected ? colors.textSecondary : colors.border}>
                  {option.subtitle}
                </AppText>
              </View>
            </Pressable>
          );
        })}
      </View>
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
    gap: 4,
  },
  headerSubtitle: {
    color: colors.textSecondary,
  },
  content: {
    padding: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    paddingVertical: spacing.lg,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  radio: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: colors.border,
    marginTop: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: colors.ink,
  },
  radioDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.ink,
  },
});
