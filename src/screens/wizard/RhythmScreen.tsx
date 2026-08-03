import { StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { confidenceLabel, type WeekDay } from '@/core';
import { colors, fontFamily, fontSize, spacing } from '@/design';
import { InfoIcon } from '@/icons';
import { useWizardStore } from '@/state';
import { AppText, Button, StepCrumb, WeekdayPicker } from '@/ui';
import type { WizardStackParamList } from '@/navigation/types';
import { PLANNING_GROUP_INDEX, WIZARD_GROUPS } from './wizard-groups';

type Props = NativeStackScreenProps<WizardStackParamList, 'Rhythm'>;

export function RhythmScreen({ navigation }: Props) {
  const trainingDays = useWizardStore((s) => s.answers.trainingDays);
  const toggleTrainingDay = useWizardStore((s) => s.toggleTrainingDay);
  const confidence = useWizardStore((s) => s.previewConfidence());

  return (
    <View style={styles.screen}>
      <StepCrumb
        groups={WIZARD_GROUPS}
        activeIndex={PLANNING_GROUP_INDEX}
        onBack={() => navigation.goBack()}
      />
      <View style={styles.header}>
        <AppText variant="heading">Quel rythme ?</AppText>
        <AppText variant="caption" style={styles.headerSubtitle}>
          Sélectionne les jours où tu préfères courir.
        </AppText>
      </View>
      <View style={styles.content}>
        <View style={styles.advice}>
          <InfoIcon size={14} color={colors.accentBlue} style={styles.adviceIcon} />
          <AppText variant="caption" style={styles.adviceText}>
            <AppText style={styles.adviceTitle}>Notre conseil{'\n'}</AppText>2 à 4 séances en
            alternance avec les jours de repos.
          </AppText>
        </View>

        <AppText variant="label" style={styles.confidenceLabel}>
          Indice de confiance
        </AppText>
        <AppText style={styles.confidenceValue}>
          {confidence}%{'  '}
          <AppText variant="label">{confidenceLabel(confidence)}</AppText>
        </AppText>

        <WeekdayPicker
          selected={trainingDays}
          onToggle={(day) => toggleTrainingDay(day as WeekDay)}
        />

        <Button
          label="Continuer"
          disabled={trainingDays.length === 0}
          onPress={() => navigation.navigate('Evaluation')}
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
  advice: {
    flexDirection: 'row',
    gap: spacing.sm,
    backgroundColor: colors.accentBlueSurface,
    borderRadius: 6,
    padding: spacing.lg,
    marginBottom: spacing.xl,
  },
  adviceIcon: {
    marginTop: 2,
  },
  adviceText: {
    flex: 1,
  },
  adviceTitle: {
    fontFamily: fontFamily.bold,
    color: colors.accentBlue,
  },
  confidenceLabel: {
    marginBottom: 4,
  },
  confidenceValue: {
    fontFamily: fontFamily.extraBold,
    fontSize: fontSize.hero,
    marginBottom: spacing.lg,
  },
  cta: {
    marginTop: spacing.xxl,
  },
});
