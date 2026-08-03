import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import {
  formatCountdown,
  formatFullDate,
  formatPaceValue,
  formatShortDuration,
  paceFromTime,
} from '@/core';
import { colors, fontFamily, fontSize, spacing } from '@/design';
import { useWizardStore } from '@/state';
import { AppText, Button, ImageSlot, StepCrumb } from '@/ui';
import type { WizardStackParamList } from '@/navigation/types';
import { OBJECTIF_GROUP_INDEX, WIZARD_GROUPS } from './wizard-groups';

type Props = NativeStackScreenProps<WizardStackParamList, 'SuperProjet'>;

export function SuperProjetScreen({ navigation }: Props) {
  const answers = useWizardStore((s) => s.answers);
  const { raceName, distanceKm, raceDate, skipChrono, targetHours, targetMinutes, targetSeconds } =
    answers;

  const totalSeconds = targetHours * 3600 + targetMinutes * 60 + targetSeconds;
  const targetTimeSeconds = skipChrono || totalSeconds === 0 ? null : totalSeconds;
  const pace = targetTimeSeconds && distanceKm ? paceFromTime(targetTimeSeconds, distanceKm) : null;

  return (
    <View style={styles.screen}>
      {/* Overrides App.tsx's default "dark" style; dark icons would be invisible here. */}
      <StatusBar style="light" />
      <ImageSlot placeholder="hero action shot" style={styles.hero}>
        <View style={styles.crumbOverlay}>
          {/* No back arrow on this step in the design: it's a celebratory recap, forward-only. */}
          <StepCrumb groups={WIZARD_GROUPS} activeIndex={OBJECTIF_GROUP_INDEX} />
        </View>

        <AppText variant="display" color={colors.white} style={styles.title}>
          Super{'\n'}Projet
        </AppText>

        <View style={styles.recap}>
          <AppText variant="heading" color={colors.white}>
            {raceName || 'Ma course'}
          </AppText>
          <View style={styles.recapRow}>
            <AppText variant="caption" color="rgba(255,255,255,0.85)">
              {raceDate ? `le ${formatFullDate(raceDate)}` : ''}
            </AppText>
            {raceDate && <AppText style={styles.countdown}>{formatCountdown(raceDate)}</AppText>}
          </View>
        </View>

        <View style={styles.chips}>
          <ChipStat label="Distance" value={distanceKm ? `${distanceKm} km` : '—'} />
          <ChipStat label="Allure" value={pace ? `${formatPaceValue(pace)}/km` : '—'} />
          <ChipStat
            label="Durée"
            value={targetTimeSeconds ? formatShortDuration(targetTimeSeconds) : '—'}
          />
        </View>
      </ImageSlot>

      <View style={styles.footer}>
        <Button label="Continuer" onPress={() => navigation.navigate('Fitness')} />
      </View>
    </View>
  );
}

function ChipStat({ label, value }: { label: string; value: string }) {
  return (
    <View>
      <AppText variant="micro" color="rgba(255,255,255,0.75)">
        {label}
      </AppText>
      <AppText style={styles.chipValue}>{value}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.ink,
  },
  hero: {
    flex: 1,
  },
  crumbOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  title: {
    position: 'absolute',
    left: spacing.xl,
    top: 92,
    fontFamily: fontFamily.extraBold,
    fontSize: fontSize.hero,
    lineHeight: 30,
  },
  recap: {
    position: 'absolute',
    left: spacing.xl,
    right: spacing.xl,
    bottom: 70,
  },
  recapRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  countdown: {
    color: colors.white,
    fontFamily: fontFamily.extraBold,
    fontSize: fontSize.xs,
  },
  chips: {
    position: 'absolute',
    left: spacing.xl,
    right: spacing.xl,
    bottom: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  chipValue: {
    color: colors.white,
    fontFamily: fontFamily.extraBold,
    fontSize: fontSize.sm,
  },
  footer: {
    padding: spacing.xl,
  },
});
