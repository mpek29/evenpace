import { StyleSheet, View } from 'react-native';
import type {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';

import { confidenceLabel } from '@/core';
import { colors, fontFamily, fontSize, spacing } from '@/design';
import { useProfileStore, useWizardStore } from '@/state';
import { AppText, Button, StepCrumb } from '@/ui';
import type { RootStackParamList, WizardStackParamList } from '@/navigation/types';
import { PLANNING_GROUP_INDEX, WIZARD_GROUPS } from './wizard-groups';

type Props = NativeStackScreenProps<WizardStackParamList, 'Evaluation'>;

export function EvaluationScreen({ navigation }: Props) {
  const vmaKmH = useProfileStore((s) => s.vmaKmH);
  const setAnswer = useWizardStore((s) => s.setAnswer);
  const generateAndSave = useWizardStore((s) => s.generateAndSave);
  const reset = useWizardStore((s) => s.reset);
  const confidence = useWizardStore((s) => s.previewConfidence());

  function finish(includeEvaluationPhase: boolean) {
    setAnswer('includeEvaluationPhase', includeEvaluationPhase);
    generateAndSave();
    reset();
    navigation
      .getParent<NativeStackNavigationProp<RootStackParamList>>()
      ?.reset({ index: 0, routes: [{ name: 'Main' }] });
  }

  return (
    <View style={styles.screen}>
      <StepCrumb
        groups={WIZARD_GROUPS}
        activeIndex={PLANNING_GROUP_INDEX}
        onBack={() => navigation.goBack()}
      />
      <View style={styles.header}>
        <AppText variant="heading">Phase d&apos;évaluation</AppText>
        <AppText variant="caption" style={styles.headerSubtitle}>
          Elle nous permet d&apos;estimer ton niveau. Sans cette phase, tu commenceras directement
          les entraînements spécifiques.
        </AppText>
      </View>
      <View style={styles.content}>
        <AppText variant="label" style={styles.confidenceLabel}>
          Indice de confiance
        </AppText>
        <AppText style={styles.confidenceValue}>
          {confidence}%{'  '}
          <AppText variant="label">{confidenceLabel(confidence)}</AppText>
        </AppText>

        <AppText variant="caption">VMA actuelle :</AppText>
        <AppText style={styles.vmaValue}>{vmaKmH} km/h</AppText>

        <Button
          label="Passer la phase d'évaluation"
          variant="outline"
          onPress={() => finish(false)}
          style={styles.skipCta}
        />
        <Button label="Continuer avec l'évaluation" onPress={() => finish(true)} />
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
  confidenceLabel: {
    marginBottom: 4,
  },
  confidenceValue: {
    fontFamily: fontFamily.extraBold,
    fontSize: fontSize.hero,
    marginBottom: spacing.xl,
  },
  vmaValue: {
    fontFamily: fontFamily.extraBold,
    fontSize: fontSize.display,
    marginTop: 2,
    marginBottom: spacing.xl,
  },
  skipCta: {
    marginBottom: spacing.base,
  },
});
