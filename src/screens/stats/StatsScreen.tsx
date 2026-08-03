import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { formatChrono, formatFullDate, formatHoursMinutes } from '@/core';
import { PAST_RACES, type PastRace } from '@/data';
import { colors, fontFamily, fontSize, spacing } from '@/design';
import { StatClockIcon, StatDistanceIcon } from '@/icons';
import { usePlanStore } from '@/state';
import { AppText } from '@/ui';

type Selection = 'all' | number;

export function StatsScreen() {
  const plan = usePlanStore((s) => s.plan);
  const [selection, setSelection] = useState<Selection>(PAST_RACES.length > 0 ? 0 : 'all');

  const selectedRace = selection === 'all' ? null : PAST_RACES[selection];

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <AppText variant="title" style={styles.title}>
        Mes statistiques
      </AppText>

      <AppText variant="label" style={styles.selectorLabel}>
        Choisir mon plan
      </AppText>
      <PlanSelector selection={selection} onChange={setSelection} raceName={plan?.raceName} />

      {selectedRace ? <RaceStats race={selectedRace} /> : <EmptyStats />}
    </ScrollView>
  );
}

function PlanSelector({
  selection,
  onChange,
  raceName,
}: {
  selection: Selection;
  onChange: (selection: Selection) => void;
  raceName?: string;
}) {
  const [open, setOpen] = useState(false);
  const label =
    selection === 'all'
      ? 'Toutes les activités'
      : (PAST_RACES[selection]?.name ?? raceName ?? 'Mon plan');
  const subLabel = selection !== 'all' ? formatFullDate(PAST_RACES[selection].date) : '';

  return (
    <View>
      <Pressable style={styles.selector} onPress={() => setOpen((v) => !v)}>
        <AppText variant="body">{label}</AppText>
        <AppText variant="caption" color={colors.textFaint}>
          {subLabel} ▾
        </AppText>
      </Pressable>
      {open && (
        <View style={styles.selectorMenu}>
          {PAST_RACES.map((race, index) => (
            <Pressable
              key={race.name}
              style={styles.selectorOption}
              onPress={() => {
                onChange(index);
                setOpen(false);
              }}
            >
              <AppText variant="body">{race.name}</AppText>
            </Pressable>
          ))}
          <Pressable
            style={styles.selectorOption}
            onPress={() => {
              onChange('all');
              setOpen(false);
            }}
          >
            <AppText variant="body">Toutes les activités</AppText>
          </Pressable>
        </View>
      )}
    </View>
  );
}

function RaceStats({ race }: { race: PastRace }) {
  return (
    <View>
      <AppText variant="heading" style={styles.sectionTitle}>
        Mes performances
      </AppText>
      <AppText style={styles.congrats}>Félicitations !</AppText>
      <AppText style={styles.finishTime}>{formatChrono(race.finishTimeSeconds)}</AppText>
      <AppText variant="label" style={styles.raceName}>
        {race.name}
      </AppText>
      <AppText variant="caption" style={styles.raceDate}>
        Course effectuée le {formatFullDate(race.date)}
      </AppText>

      <View style={styles.pictoRow}>
        <View style={styles.pictoStat}>
          <StatClockIcon size={14} color={colors.ink} />
          <AppText style={styles.pictoValue}>{formatChrono(race.finishTimeSeconds)}</AppText>
        </View>
        <View style={styles.pictoDivider} />
        <View style={styles.pictoStat}>
          <StatDistanceIcon size={14} color={colors.ink} />
          <AppText style={styles.pictoValue}>{race.distanceKm} km</AppText>
        </View>
      </View>

      <AppText variant="heading" style={styles.sectionTitle}>
        En running
      </AppText>
      <StatGrid
        rows={[
          [
            {
              value: `${race.sessionsCompleted}/${race.sessionsPlanned}`,
              label: 'Séances réalisées',
            },
            {
              value: `${race.debriefingsCompleted}/${race.debriefingsPlanned}`,
              label: 'Debriefings',
            },
          ],
          [
            { value: String(race.totalDistanceKm), label: 'km parcourus' },
            { value: formatHoursMinutes(race.totalTrainingSeconds), label: "d'entraînement" },
          ],
        ]}
      />
    </View>
  );
}

function EmptyStats() {
  return (
    <View>
      <AppText variant="heading" style={styles.sectionTitle}>
        Mes performances
      </AppText>
      <View style={styles.periodRow}>
        {['Année dernière', 'Cette année', 'Ce mois-ci'].map((label, index) => (
          <View key={label} style={[styles.periodChip, index === 2 && styles.periodChipActive]}>
            <AppText variant="micro">{label}</AppText>
          </View>
        ))}
      </View>
      <StatGrid
        rows={[
          [
            { value: '0', label: 'Plans au total' },
            { value: '0', label: 'Courses effectuées' },
          ],
        ]}
      />
      <AppText variant="heading" style={styles.sectionTitle}>
        En running
      </AppText>
      <StatGrid
        rows={[
          [
            { value: '0', label: 'Aucune activité réalisée' },
            { value: '0', label: 'Aucun debriefing' },
          ],
          [
            { value: '0', label: 'km parcourus' },
            { value: '0h00', label: "d'entraînement" },
          ],
        ]}
      />
    </View>
  );
}

function StatGrid({ rows }: { rows: { value: string; label: string }[][] }) {
  return (
    <View style={styles.grid}>
      {rows.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.gridRow}>
          {row.map((cell) => (
            <View key={cell.label} style={styles.gridCell}>
              <AppText variant="display">{cell.value}</AppText>
              <AppText variant="caption" style={styles.gridLabel}>
                {cell.label}
              </AppText>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    padding: spacing.xl,
    paddingBottom: spacing.xxxl,
  },
  title: {
    marginBottom: spacing.lg,
  },
  selectorLabel: {
    marginBottom: spacing.xs,
  },
  selector: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    padding: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  selectorMenu: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    marginTop: -spacing.lg,
    marginBottom: spacing.xl,
    overflow: 'hidden',
  },
  selectorOption: {
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },
  sectionTitle: {
    marginBottom: spacing.base,
  },
  congrats: {
    textAlign: 'center',
    fontFamily: fontFamily.bold,
    fontSize: fontSize.base,
  },
  finishTime: {
    textAlign: 'center',
    color: colors.positive,
    fontFamily: fontFamily.extraBold,
    fontSize: fontSize.display,
    marginBottom: spacing.xs,
  },
  raceName: {
    textAlign: 'center',
  },
  raceDate: {
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  pictoRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: spacing.xl,
  },
  pictoStat: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  pictoValue: {
    fontFamily: fontFamily.extraBold,
    fontSize: fontSize.md,
  },
  pictoDivider: {
    width: 1,
    backgroundColor: colors.border,
  },
  periodRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  periodChip: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    paddingVertical: spacing.base,
    alignItems: 'center',
  },
  periodChipActive: {
    borderWidth: 2,
    borderColor: colors.ink,
  },
  grid: {
    marginBottom: spacing.xl,
  },
  gridRow: {
    flexDirection: 'row',
  },
  gridCell: {
    flex: 1,
    alignItems: 'center',
    marginBottom: spacing.base,
  },
  gridLabel: {
    marginTop: 2,
  },
});
