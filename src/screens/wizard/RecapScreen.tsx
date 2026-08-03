import { Pressable, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { ComponentType } from 'react';
import type { LucideProps } from 'lucide-react-native';

import { colors, spacing } from '@/design';
import {
  BackIcon,
  WizardConnectivityIcon,
  WizardObjectifIcon,
  WizardPlanningIcon,
  WizardProfileIcon,
} from '@/icons';
import { AppText, Button, Divider } from '@/ui';
import type { WizardStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<WizardStackParamList, 'Recap'>;

interface InfoGroup {
  icon: ComponentType<LucideProps>;
  title: string;
  subtitle: string;
}

const GROUPS: readonly InfoGroup[] = [
  { icon: WizardObjectifIcon, title: 'Ton objectif', subtitle: 'Date, chrono' },
  {
    icon: WizardProfileIcon,
    title: 'Tes infos de coureur·euse',
    subtitle: 'Meilleures performances, VMA',
  },
  { icon: WizardConnectivityIcon, title: 'Connectivité', subtitle: 'Montre, Strava, Apple santé…' },
  {
    icon: WizardPlanningIcon,
    title: 'Ton planning',
    subtitle: "Forme physique, jours d'entraînements",
  },
];

export function RecapScreen({ navigation }: Props) {
  return (
    <View style={styles.screen}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Retour"
        onPress={() => navigation.goBack()}
        style={styles.back}
        hitSlop={8}
      >
        <BackIcon size={20} color={colors.ink} />
      </Pressable>

      <View style={styles.header}>
        <AppText variant="heading">Bien préparer ton projet</AppText>
        <AppText variant="caption" style={styles.headerSubtitle}>
          Nous avons besoin d&apos;informations pour personnaliser ton plan.
        </AppText>
      </View>

      <View style={styles.list}>
        {GROUPS.map((group, index) => (
          <View key={group.title}>
            <View style={styles.row}>
              <group.icon size={16} color={colors.ink} strokeWidth={2} />
              <View>
                <AppText variant="label">{group.title}</AppText>
                <AppText variant="caption">{group.subtitle}</AppText>
              </View>
            </View>
            {index < GROUPS.length - 1 && <Divider />}
          </View>
        ))}
        <Button label="Démarrer" onPress={() => navigation.navigate('Goal')} style={styles.cta} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.white,
  },
  back: {
    padding: spacing.xl,
  },
  header: {
    backgroundColor: colors.cream,
    padding: spacing.xl,
    gap: 4,
  },
  headerSubtitle: {
    color: colors.textSecondary,
  },
  list: {
    padding: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    paddingVertical: spacing.lg,
  },
  cta: {
    marginTop: spacing.base,
  },
});
