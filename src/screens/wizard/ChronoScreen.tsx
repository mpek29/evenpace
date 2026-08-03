import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { formatPaceValue, paceFromTime } from '@/core';
import { colors, fontFamily, fontSize, spacing } from '@/design';
import { useWizardStore } from '@/state';
import { AppText, Button, StepCrumb } from '@/ui';
import type { WizardStackParamList } from '@/navigation/types';
import { OBJECTIF_GROUP_INDEX, WIZARD_GROUPS } from './wizard-groups';

type Props = NativeStackScreenProps<WizardStackParamList, 'Chrono'>;

export function ChronoScreen({ navigation }: Props) {
  const { targetHours, targetMinutes, targetSeconds, distanceKm } = useWizardStore(
    (s) => s.answers,
  );
  const setAnswer = useWizardStore((s) => s.setAnswer);

  const totalSeconds = targetHours * 3600 + targetMinutes * 60 + targetSeconds;
  const averagePace =
    distanceKm && totalSeconds > 0 ? paceFromTime(totalSeconds, distanceKm) : null;

  function proceed(skip: boolean) {
    setAnswer('skipChrono', skip);
    navigation.navigate('SuperProjet');
  }

  return (
    <View style={styles.screen}>
      <StepCrumb
        groups={WIZARD_GROUPS}
        activeIndex={OBJECTIF_GROUP_INDEX}
        onBack={() => navigation.goBack()}
      />
      <View style={styles.header}>
        <AppText variant="heading">Le chrono ?</AppText>
        <AppText variant="caption" style={styles.headerSubtitle}>
          Indique ton objectif de chrono, ou passe pour le définir plus tard.
        </AppText>
      </View>
      <View style={styles.content}>
        <View style={styles.timeRow}>
          <TimeBox
            label="h"
            value={targetHours}
            onChange={(v) => setAnswer('targetHours', v)}
            max={23}
          />
          <TimeBox
            label="min"
            value={targetMinutes}
            onChange={(v) => setAnswer('targetMinutes', v)}
            max={59}
          />
          <TimeBox
            label="sec"
            value={targetSeconds}
            onChange={(v) => setAnswer('targetSeconds', v)}
            max={59}
          />
        </View>
        <AppText variant="caption" style={styles.hint}>
          Durée max : 23h59&apos;59&quot;
        </AppText>
        {averagePace !== null && (
          <AppText variant="body">
            Allure moyenne :{' '}
            <AppText style={styles.paceValue}>{formatPaceValue(averagePace)}</AppText>/km
          </AppText>
        )}

        <Button label="Continuer" onPress={() => proceed(false)} style={styles.cta} />
        <Pressable onPress={() => proceed(true)} style={styles.skip}>
          <AppText variant="caption" color={colors.textMuted}>
            Passer
          </AppText>
        </Pressable>
      </View>
    </View>
  );
}

function TimeBox({
  label,
  value,
  onChange,
  max,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  max: number;
}) {
  return (
    <View style={styles.timeBox}>
      <TextInput
        value={String(value)}
        onChangeText={(text) => {
          const parsed = Math.min(max, Math.max(0, Number(text.replace(/[^0-9]/g, '')) || 0));
          onChange(parsed);
        }}
        keyboardType="number-pad"
        style={styles.timeInput}
        maxLength={2}
      />
      <AppText variant="caption" style={styles.timeLabel}>
        {label}
      </AppText>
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
  timeRow: {
    flexDirection: 'row',
    gap: spacing.base,
    marginBottom: spacing.lg,
  },
  timeBox: {
    flex: 1,
    backgroundColor: colors.cream,
    borderRadius: 8,
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  timeInput: {
    fontFamily: fontFamily.extraBold,
    fontSize: fontSize.hero,
    color: colors.textPrimary,
    textAlign: 'center',
    minWidth: 36,
    padding: 0,
  },
  timeLabel: {
    marginTop: 2,
  },
  hint: {
    marginBottom: spacing.xl,
  },
  paceValue: {
    fontFamily: fontFamily.bold,
  },
  cta: {
    marginTop: spacing.xxl,
  },
  skip: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
});
