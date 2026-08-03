import { StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { addDays, daysBetween } from '@/core';
import { colors, fontFamily, fontSize, spacing } from '@/design';
import { useWizardStore } from '@/state';
import { AppText, Button, StepCrumb } from '@/ui';
import type { WizardStackParamList } from '@/navigation/types';
import { DateStepper } from './DateStepper';
import { OBJECTIF_GROUP_INDEX, WIZARD_GROUPS } from './wizard-groups';

type Props = NativeStackScreenProps<WizardStackParamList, 'Duration'>;

export function DurationScreen({ navigation }: Props) {
  const { raceDate, startDate } = useWizardStore((s) => s.answers);
  const setAnswer = useWizardStore((s) => s.setAnswer);

  const effectiveRaceDate = raceDate ?? addDays(new Date(), 42);
  const effectiveStartDate = startDate ?? new Date();
  const durationDays = Math.max(0, daysBetween(effectiveStartDate, effectiveRaceDate));

  return (
    <View style={styles.screen}>
      <StepCrumb
        groups={WIZARD_GROUPS}
        activeIndex={OBJECTIF_GROUP_INDEX}
        onBack={() => navigation.goBack()}
      />
      <View style={styles.header}>
        <AppText variant="heading">Quelle durée</AppText>
        <AppText variant="caption" style={styles.headerSubtitle}>
          Combien de temps souhaites-tu t&apos;entraîner ? De 6 à 26 semaines.
        </AppText>
      </View>
      <View style={styles.content}>
        <DateStepper date={effectiveRaceDate} onChange={(date) => setAnswer('raceDate', date)} />
        <AppText variant="label" style={styles.label}>
          Quand veux-tu débuter ?
        </AppText>
        <DateStepper date={effectiveStartDate} onChange={(date) => setAnswer('startDate', date)} />

        <AppText variant="body" style={styles.durationLine}>
          Durée du plan : <AppText style={styles.durationValue}>{durationDays}</AppText> jours
        </AppText>

        <Button
          label="Continuer"
          onPress={() => {
            setAnswer('raceDate', effectiveRaceDate);
            setAnswer('startDate', effectiveStartDate);
            navigation.navigate('Chrono');
          }}
          style={styles.cta}
        />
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
  label: {
    marginVertical: spacing.lg,
  },
  durationLine: {
    marginTop: spacing.xl,
    fontSize: fontSize.base,
  },
  durationValue: {
    fontFamily: fontFamily.extraBold,
    fontSize: fontSize.display,
  },
  cta: {
    marginTop: spacing.xxl,
  },
});
