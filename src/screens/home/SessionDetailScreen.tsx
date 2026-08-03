import { ScrollView, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { findSessionForDate, formatFullDate, formatPace, formatShortDuration } from '@/core';
import { colors, sessionTypeTag, spacing } from '@/design';
import { usePlanStore } from '@/state';
import { AppText, Card, Divider, PhaseDot, ScreenHeader } from '@/ui';
import type { RootStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'SessionDetail'>;

/**
 * Not in the design handoff (README: "not included in this handoff yet —
 * build a reasonable detail screen following the app's card/typography
 * conventions until one is designed"). Reuses the same cream-card and
 * pace/distance/duration chip pattern as Home and Planning.
 */
export function SessionDetailScreen({ route, navigation }: Props) {
  const plan = usePlanStore((s) => s.plan);
  const date = new Date(route.params.sessionDate);
  const session = plan ? findSessionForDate(plan, date) : undefined;

  return (
    <View style={styles.screen}>
      <ScreenHeader title="Détail de la séance" onBack={() => navigation.goBack()} />
      {session ? (
        <ScrollView contentContainerStyle={styles.content}>
          <AppText variant="caption" style={styles.date}>
            {formatFullDate(date)}
          </AppText>
          <AppText variant="title">{session.title}</AppText>
          <PhaseDot
            color={sessionTypeTag[session.type].color}
            label={sessionTypeTag[session.type].label}
          />

          <Card style={styles.card}>
            <Row label="Allure" value={formatPace(session.paceSecPerKm)} />
            <Divider style={styles.rowDivider} />
            <Row label="Distance" value={`${session.distanceKm} km`} />
            <Divider style={styles.rowDivider} />
            <Row label="Durée" value={formatShortDuration(session.durationSeconds)} />
          </Card>
        </ScrollView>
      ) : (
        <View style={styles.empty}>
          <AppText color={colors.textMuted}>Aucune séance ce jour-là.</AppText>
        </View>
      )}
    </View>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <AppText variant="body" color={colors.textSecondary}>
        {label}
      </AppText>
      <AppText variant="label">{value}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    padding: spacing.xxl,
    gap: spacing.base,
  },
  date: {
    marginBottom: spacing.xs,
  },
  card: {
    marginTop: spacing.xl,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
  },
  rowDivider: {
    marginVertical: spacing.xs,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
