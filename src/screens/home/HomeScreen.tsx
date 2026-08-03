import { ScrollView, StyleSheet, View } from 'react-native';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

import {
  findSessionForDate,
  findWeekForDate,
  formatCountdown,
  formatHoursMinutes,
  formatPace,
  formatShortDuration,
  weekTotals,
} from '@/core';
import { colors, sessionTypeTag, spacing } from '@/design';
import { RestDayIcon, StartSessionIcon } from '@/icons';
import { usePlanStore } from '@/state';
import {
  AppText,
  Button,
  Divider,
  IconCircleButton,
  ImageSlot,
  PhaseDot,
  PillBadge,
  ProgressRing,
} from '@/ui';
import type { MainTabParamList, RootStackParamList } from '@/navigation/types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Home'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function HomeScreen({ navigation }: Props) {
  const plan = usePlanStore((s) => s.plan);

  if (!plan) {
    return <NoPlanHome onCreatePlan={() => navigation.navigate('Wizard', { screen: 'Recap' })} />;
  }

  const today = new Date();
  const week = findWeekForDate(plan, today);
  const session = findSessionForDate(plan, today);
  const totals = week ? weekTotals(week) : { durationSeconds: 0, distanceKm: 0 };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.headerCard}>
        <View style={styles.headerRow}>
          <AppText variant="title">{plan.raceName}</AppText>
          <PillBadge label={formatCountdown(plan.raceDate, today)} />
        </View>
        <View style={styles.confidenceRow}>
          <AppText variant="display" style={styles.confidenceValue}>
            {plan.confidence}
            <AppText variant="body" style={styles.percentSign}>
              %
            </AppText>
          </AppText>
          <View style={styles.confidenceDivider} />
          <View>
            <AppText variant="label">Au top !</AppText>
            <View style={styles.chipRow}>
              <AppText variant="caption">{formatPace(plan.targetPaceSecPerKm)}</AppText>
              <AppText variant="caption">{plan.distanceKm} km</AppText>
              <AppText variant="caption">{formatShortDuration(plan.targetTimeSeconds)}</AppText>
            </View>
          </View>
        </View>
      </View>

      <ImageSlot
        placeholder={
          session
            ? 'trail runner on a ridge, moody light'
            : 'two friends laughing outdoors, rest day'
        }
        gradient="light"
        style={styles.hero}
      >
        <View style={styles.dayBadge}>
          <AppText style={styles.dayBadgeLabel}>{weekdayBadgeLabel(today)}</AppText>
          <View style={styles.dayBadgeCircle}>
            <AppText style={styles.dayBadgeNumber}>{today.getDate()}</AppText>
          </View>
        </View>

        {session ? (
          <View style={styles.overlayCard}>
            <AppText variant="label" color={colors.white} style={styles.overlayTitle}>
              {session.title}
            </AppText>
            <PhaseDot
              color={sessionTypeTag[session.type].color}
              label={sessionTypeTag[session.type].label}
            />
            <Divider color="rgba(255,255,255,0.3)" style={styles.overlayDivider} />
            <View style={styles.overlayFooter}>
              <View style={styles.overlayStats}>
                <AppText variant="caption" color="rgba(255,255,255,0.85)">
                  {formatPace(session.paceSecPerKm)}
                </AppText>
                <AppText variant="caption" color="rgba(255,255,255,0.85)">
                  --/{session.distanceKm} km
                </AppText>
                <AppText variant="caption" color="rgba(255,255,255,0.85)">
                  --/{formatShortDuration(session.durationSeconds)}
                </AppText>
              </View>
              <IconCircleButton
                icon={StartSessionIcon}
                accessibilityLabel="Démarrer la séance"
                onPress={() =>
                  navigation.navigate('SessionDetail', { sessionDate: session.date.toISOString() })
                }
              />
            </View>
          </View>
        ) : (
          <View style={styles.overlayCard}>
            <RestDayIcon size={18} color={colors.white} style={styles.restIcon} />
            <AppText variant="label" color={colors.white} style={styles.overlayTitle}>
              Jour de repos
            </AppText>
            <AppText variant="caption" color="rgba(255,255,255,0.9)">
              Aujourd&apos;hui, repos ! Fais une séance de récupération ou de yoga.
            </AppText>
          </View>
        )}
      </ImageSlot>

      {week && (
        <View style={styles.weekSection}>
          <AppText variant="micro" style={styles.weekEyebrow}>
            SEMAINE {week.index + 1}/{plan.totalWeeks}
          </AppText>
          <AppText variant="heading" style={styles.weekTitle}>
            Cette semaine
          </AppText>
          <View style={styles.rings}>
            <ProgressRing
              value={`--/${formatHoursMinutes(totals.durationSeconds)}`}
              label="Durée totale"
            />
            <ProgressRing value={`--/${totals.distanceKm}km`} label="Distance totale" />
          </View>
        </View>
      )}
    </ScrollView>
  );
}

function weekdayBadgeLabel(date: Date): string {
  return ['DIM.', 'LUN.', 'MAR.', 'MER.', 'JEU.', 'VEN.', 'SAM.'][date.getDay()];
}

function NoPlanHome({ onCreatePlan }: { onCreatePlan: () => void }) {
  return (
    <View style={styles.screen}>
      <ImageSlot placeholder="runners in motion, hero" gradient="light" style={styles.noPlanHero} />
      <View style={styles.noPlanCard}>
        <AppText variant="title" style={styles.noPlanHeadline}>
          Prêt à te mettre en mouvement ?
        </AppText>
        <AppText variant="body" color={colors.textSecondary} style={styles.noPlanSubcopy}>
          Nos plans running, trail et maintien en forme n&apos;attendent que toi !
        </AppText>
        <Button label="Créer un plan d'entraînement" onPress={onCreatePlan} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    paddingBottom: spacing.xxxl,
  },
  headerCard: {
    backgroundColor: colors.cream,
    padding: spacing.xl,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  confidenceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    marginTop: spacing.md,
  },
  confidenceValue: {
    fontSize: 32,
  },
  percentSign: {
    fontSize: 14,
  },
  confidenceDivider: {
    width: 1,
    height: 26,
    backgroundColor: colors.border,
  },
  chipRow: {
    flexDirection: 'row',
    gap: spacing.base,
    marginTop: 2,
  },
  hero: {
    height: 290,
  },
  dayBadge: {
    position: 'absolute',
    left: spacing.xl,
    top: spacing.lg,
    alignItems: 'center',
    gap: 4,
  },
  dayBadgeLabel: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 10,
    letterSpacing: 0.5,
  },
  dayBadgeCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayBadgeNumber: {
    fontWeight: '800',
    fontSize: 14,
  },
  overlayCard: {
    position: 'absolute',
    left: spacing.base,
    right: spacing.base,
    bottom: spacing.base,
    backgroundColor: 'rgba(20,20,20,0.55)',
    borderRadius: 8,
    padding: spacing.xl,
  },
  overlayTitle: {
    marginBottom: spacing.sm,
  },
  overlayDivider: {
    marginVertical: spacing.base,
  },
  overlayFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  overlayStats: {
    flexDirection: 'row',
    gap: spacing.lg,
  },
  restIcon: {
    marginBottom: spacing.xs,
  },
  weekSection: {
    paddingVertical: spacing.xl,
    alignItems: 'center',
  },
  weekEyebrow: {
    color: colors.textMuted,
  },
  weekTitle: {
    marginBottom: spacing.lg,
  },
  rings: {
    flexDirection: 'row',
    gap: spacing.xl,
  },
  noPlanHero: {
    height: 230,
  },
  noPlanCard: {
    backgroundColor: colors.cream,
    padding: spacing.xxl,
    alignItems: 'center',
    gap: spacing.lg,
  },
  noPlanHeadline: {
    textAlign: 'center',
  },
  noPlanSubcopy: {
    textAlign: 'center',
  },
});
