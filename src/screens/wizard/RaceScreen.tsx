import { StyleSheet, TextInput, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { colors, fontFamily, fontSize, spacing } from '@/design';
import { useWizardStore } from '@/state';
import { AppText, Button, Chip, StepCrumb } from '@/ui';
import type { WizardStackParamList } from '@/navigation/types';
import { OBJECTIF_GROUP_INDEX, WIZARD_GROUPS } from './wizard-groups';

type Props = NativeStackScreenProps<WizardStackParamList, 'Race'>;

export function RaceScreen({ navigation }: Props) {
  const raceName = useWizardStore((s) => s.answers.raceName);
  const distanceKm = useWizardStore((s) => s.answers.distanceKm);
  const setAnswer = useWizardStore((s) => s.setAnswer);

  return (
    <View style={styles.screen}>
      <StepCrumb
        groups={WIZARD_GROUPS}
        activeIndex={OBJECTIF_GROUP_INDEX}
        onBack={() => navigation.goBack()}
      />
      <View style={styles.header}>
        <AppText variant="heading">Ta course</AppText>
        <AppText variant="caption" style={styles.headerSubtitle}>
          Indique-nous la course pour laquelle tu souhaites te préparer !
        </AppText>
      </View>
      <View style={styles.content}>
        <TextInput
          value={raceName}
          onChangeText={(text) => setAnswer('raceName', text)}
          placeholder="Nom de la course"
          placeholderTextColor={colors.textFaint}
          style={styles.input}
        />
        <AppText variant="caption" style={styles.hint}>
          Entre 5 km et 50 km
        </AppText>
        <View style={styles.chips}>
          <View style={styles.chipRow}>
            <Chip
              label="5 km"
              selected={distanceKm === 5}
              onPress={() => setAnswer('distanceKm', 5)}
            />
            <Chip
              label="10 km"
              selected={distanceKm === 10}
              onPress={() => setAnswer('distanceKm', 10)}
            />
          </View>
          <View style={styles.chipRow}>
            <Chip
              label="21.1 km"
              selected={distanceKm === 21.1}
              onPress={() => setAnswer('distanceKm', 21.1)}
            />
            <Chip
              label="42.2 km"
              selected={distanceKm === 42.2}
              onPress={() => setAnswer('distanceKm', 42.2)}
            />
          </View>
        </View>
        <Button
          label="Continuer"
          disabled={!raceName || !distanceKm}
          onPress={() => navigation.navigate('Duration')}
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
  input: {
    borderWidth: 1,
    borderColor: colors.textFaint,
    borderRadius: 6,
    padding: spacing.lg,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    marginBottom: spacing.lg,
  },
  hint: {
    marginBottom: spacing.base,
  },
  chips: {
    gap: spacing.sm,
  },
  chipRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  cta: {
    marginTop: spacing.xxl,
  },
});
