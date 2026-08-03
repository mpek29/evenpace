import { ScrollView, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { colors, spacing } from '@/design';
import { EditIcon, FeedbackIcon } from '@/icons';
import { useProfileStore } from '@/state';
import { AppText, IconCircleButton, ListRow } from '@/ui';
import type { SettingsStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<SettingsStackParamList, 'SettingsHome'>;

export function SettingsScreen({ navigation }: Props) {
  const { name, email, vmaKmH } = useProfileStore();

  return (
    <ScrollView style={styles.screen}>
      <View style={styles.header}>
        <AppText variant="title">{name}</AppText>
        <AppText variant="body" color={colors.textSecondary} style={styles.email}>
          {email}
        </AppText>
        <View style={styles.vmaRow}>
          <AppText variant="label">
            Ma VMA : <AppText variant="label">{vmaKmH} km/h</AppText>
          </AppText>
          <IconCircleButton
            icon={EditIcon}
            tone="white"
            accessibilityLabel="Modifier ma VMA"
            onPress={() => navigation.navigate('EditVma')}
          />
        </View>
      </View>

      <ListRow title="Plans d'entraînement" />
      <ListRow title="Mon palmarès de course" />
      <ListRow title="Mes applications connectées" />
      <ListRow title="Mes préférences" onPress={() => navigation.navigate('Preferences')} />

      <View style={styles.feedback}>
        <FeedbackIcon size={12} color={colors.accentBlue} />
        <AppText variant="label" color={colors.accentBlue}>
          Ton avis compte !
        </AppText>
      </View>
    </ScrollView>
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
  },
  email: {
    marginBottom: spacing.base,
  },
  vmaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  feedback: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    margin: spacing.xl,
    backgroundColor: colors.accentBlueSurface,
    borderRadius: 6,
    padding: spacing.lg,
  },
});
