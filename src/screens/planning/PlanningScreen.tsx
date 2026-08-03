import type { ComponentType } from 'react';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { LucideProps } from 'lucide-react-native';

import {
  findSessionForDate,
  findWeekForDate,
  formatMonthYear,
  formatPace,
  formatShortDuration,
  formatWeekRange,
  weekdayShort,
  type PhaseId,
  type PlanWeek,
} from '@/core';
import { colors, fontFamily, fontSize, sessionTypeTag, spacing } from '@/design';
import {
  PhaseDeveloppementIcon,
  PhaseEvaluationIcon,
  PhaseSpecifiqueIcon,
  SessionRowIcon,
} from '@/icons';
import { usePlanStore } from '@/state';
import { AppText, IconCircleButton, PhaseDot, SegmentedControl } from '@/ui';
import type { MainTabParamList, RootStackParamList } from '@/navigation/types';
import { buildMonthGrid } from './calendar-grid';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Planning'>,
  NativeStackScreenProps<RootStackParamList>
>;

type Tab = 'plans' | 'calendrier';

const PHASE_META: Record<PhaseId, { label: string; icon: ComponentType<LucideProps> }> = {
  evaluation: { label: 'ÉVALUATION', icon: PhaseEvaluationIcon },
  developpement: { label: 'DÉVELOPPEMENT', icon: PhaseDeveloppementIcon },
  'allure-specifique': { label: 'ALLURE SPÉCIFIQUE', icon: PhaseSpecifiqueIcon },
};

export function PlanningScreen({ navigation }: Props) {
  const [tab, setTab] = useState<Tab>('plans');
  const plan = usePlanStore((s) => s.plan);

  const openSession = (date: Date) =>
    navigation.navigate('SessionDetail', { sessionDate: date.toISOString() });

  return (
    <View style={styles.screen}>
      <View style={styles.tabsWrap}>
        <SegmentedControl
          options={[
            { value: 'plans', label: 'Plans' },
            { value: 'calendrier', label: 'Calendrier' },
          ]}
          value={tab}
          onChange={setTab}
        />
      </View>

      {!plan ? (
        <View style={styles.empty}>
          <AppText color={colors.textMuted}>Aucun plan actif pour le moment.</AppText>
        </View>
      ) : tab === 'plans' ? (
        <PlansList plan={plan} onOpenSession={openSession} />
      ) : (
        <CalendarView plan={plan} onOpenSession={openSession} />
      )}
    </View>
  );
}

function PlansList({
  plan,
  onOpenSession,
}: {
  plan: NonNullable<ReturnType<typeof usePlanStore.getState>['plan']>;
  onOpenSession: (date: Date) => void;
}) {
  const today = new Date();
  const currentWeekIndex = findWeekForDate(plan, today)?.index;

  return (
    <ScrollView contentContainerStyle={styles.plansContent}>
      {plan.weeks.map((week, index) => {
        const previousPhase = index > 0 ? plan.weeks[index - 1].phaseId : null;
        const showPhaseHeader = week.phaseId !== previousPhase;
        const phase = PHASE_META[week.phaseId];

        return (
          <View key={week.index}>
            {showPhaseHeader && (
              <View style={styles.phaseHeader}>
                <phase.icon size={13} color={colors.ink} strokeWidth={2} />
                <AppText style={styles.phaseHeaderLabel}>{phase.label}</AppText>
              </View>
            )}
            <WeekMeta plan={plan} week={week} isCurrent={week.index === currentWeekIndex} />
            {week.sessions.map((session) => (
              <Pressable
                key={session.date.toISOString()}
                style={styles.sessionCard}
                onPress={() => onOpenSession(session.date)}
              >
                <View style={styles.sessionCardBody}>
                  <AppText variant="micro" style={styles.sessionDay}>
                    {weekdayShort(session.date)} {session.date.getDate()}
                  </AppText>
                  <PhaseDot color={sessionTypeTag[session.type].color} label={session.title} />
                  <AppText variant="caption" style={styles.sessionStats}>
                    {formatPace(session.paceSecPerKm)} · {session.distanceKm} km ·{' '}
                    {formatShortDuration(session.durationSeconds)}
                  </AppText>
                </View>
                <IconCircleButton
                  icon={SessionRowIcon}
                  accessibilityLabel={`Ouvrir ${session.title}`}
                  onPress={() => onOpenSession(session.date)}
                />
              </Pressable>
            ))}
          </View>
        );
      })}
    </ScrollView>
  );
}

function WeekMeta({
  plan,
  week,
  isCurrent,
}: {
  plan: { totalWeeks: number };
  week: PlanWeek;
  isCurrent: boolean;
}) {
  return (
    <View style={[styles.weekMeta, isCurrent && styles.weekMetaCurrent]}>
      <AppText style={isCurrent ? styles.weekMetaNumberCurrent : styles.weekMetaNumber}>
        {week.index + 1}
        <AppText style={styles.weekMetaOf}> /{plan.totalWeeks} semaines</AppText>
      </AppText>
      <AppText variant="caption" style={styles.weekMetaRange}>
        {formatWeekRange(week.startDate, week.endDate)}
        {week.intensity === 'intense' ? ' · Intense' : ''}
      </AppText>
    </View>
  );
}

function CalendarView({
  plan,
  onOpenSession,
}: {
  plan: NonNullable<ReturnType<typeof usePlanStore.getState>['plan']>;
  onOpenSession: (date: Date) => void;
}) {
  const today = new Date();
  const [monthOffset, setMonthOffset] = useState(0);
  const visibleMonth = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
  const weeks = buildMonthGrid(visibleMonth.getFullYear(), visibleMonth.getMonth());

  return (
    <View style={styles.calendarWrap}>
      <View style={styles.weekdayRow}>
        {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((letter, i) => (
          <AppText key={i} variant="micro" style={styles.weekdayLetter}>
            {letter}
          </AppText>
        ))}
      </View>
      <ScrollView>
        {weeks.map((week, weekIndex) => (
          <View key={weekIndex} style={styles.calendarRow}>
            {week.map((day) => {
              const session = findSessionForDate(plan, day.date);
              const isToday =
                day.date.getFullYear() === today.getFullYear() &&
                day.date.getMonth() === today.getMonth() &&
                day.date.getDate() === today.getDate();
              return (
                <Pressable
                  key={day.date.toISOString()}
                  style={styles.calendarCell}
                  disabled={!session}
                  onPress={() => session && onOpenSession(day.date)}
                >
                  <View style={[styles.calendarCellInner, isToday && styles.calendarCellToday]}>
                    <AppText
                      style={[
                        styles.calendarDayNumber,
                        !day.inCurrentMonth && styles.calendarDayNumberFaded,
                        isToday && styles.calendarDayNumberToday,
                      ]}
                    >
                      {day.date.getDate()}
                    </AppText>
                  </View>
                  {session && (
                    <View
                      style={[
                        styles.calendarTagUnderline,
                        { borderBottomColor: sessionTypeTag[session.type].color },
                      ]}
                    >
                      <AppText style={styles.calendarTagLabel}>
                        {sessionTypeTag[session.type].label}
                      </AppText>
                    </View>
                  )}
                </Pressable>
              );
            })}
          </View>
        ))}
      </ScrollView>
      <View style={styles.monthNav}>
        <Pressable onPress={() => setMonthOffset((v) => v - 1)} hitSlop={8}>
          <AppText color={colors.white}>‹</AppText>
        </Pressable>
        <AppText style={styles.monthNavLabel}>{formatMonthYear(visibleMonth)}</AppText>
        <Pressable onPress={() => setMonthOffset((v) => v + 1)} hitSlop={8}>
          <AppText color={colors.white}>›</AppText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.white,
  },
  tabsWrap: {
    padding: spacing.lg,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plansContent: {
    paddingBottom: spacing.xxxl,
  },
  phaseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.cream,
    paddingVertical: spacing.base,
  },
  phaseHeaderLabel: {
    fontFamily: fontFamily.extraBold,
    fontSize: fontSize.xs,
    letterSpacing: 0.5,
  },
  weekMeta: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.base,
  },
  weekMetaCurrent: {
    backgroundColor: '#e7e4dd',
  },
  weekMetaNumber: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.sm,
    color: colors.textMuted,
  },
  weekMetaNumberCurrent: {
    fontFamily: fontFamily.extraBold,
    fontSize: fontSize.display,
  },
  weekMetaOf: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.xs,
  },
  weekMetaRange: {
    marginTop: 2,
  },
  sessionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.cream,
    borderRadius: 6,
    padding: spacing.lg,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  sessionCardBody: {
    flex: 1,
    gap: 4,
  },
  sessionDay: {
    color: colors.textMuted,
  },
  sessionStats: {
    color: colors.textSecondary,
  },
  calendarWrap: {
    flex: 1,
  },
  weekdayRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: spacing.sm,
  },
  weekdayLetter: {
    width: 30,
    textAlign: 'center',
    color: colors.textSecondary,
  },
  calendarRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: spacing.xs,
  },
  calendarCell: {
    width: 30,
    alignItems: 'center',
    gap: 2,
  },
  calendarCellInner: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  calendarCellToday: {
    backgroundColor: colors.ink,
  },
  calendarDayNumber: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xs,
    color: colors.textPrimary,
  },
  calendarDayNumberFaded: {
    color: colors.textFaint,
  },
  calendarDayNumberToday: {
    color: colors.white,
  },
  calendarTagUnderline: {
    borderBottomWidth: 2,
  },
  calendarTagLabel: {
    fontFamily: fontFamily.extraBold,
    fontSize: 6,
    color: colors.textSecondary,
  },
  monthNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.ink,
    borderRadius: 20,
    marginHorizontal: spacing.lg,
    marginVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.base,
  },
  monthNavLabel: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xs,
    color: colors.white,
  },
});
