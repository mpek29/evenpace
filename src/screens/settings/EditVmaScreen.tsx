import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { colors, fontFamily, fontSize, spacing } from '@/design';
import { useProfileStore } from '@/state';
import { AppText, Button, ScreenHeader } from '@/ui';
import type { SettingsStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<SettingsStackParamList, 'EditVma'>;

export function EditVmaScreen({ navigation }: Props) {
  const vmaKmH = useProfileStore((s) => s.vmaKmH);
  const setVma = useProfileStore((s) => s.setVma);
  const [value, setValue] = useState(String(vmaKmH));

  function save() {
    const parsed = Number(value.replace(',', '.'));
    if (Number.isFinite(parsed) && parsed > 0) {
      setVma(Math.round(parsed * 100) / 100);
    }
    navigation.goBack();
  }

  return (
    <View style={styles.screen}>
      <ScreenHeader title="Modifier ma VMA" onBack={() => navigation.goBack()} />
      <View style={styles.content}>
        <AppText variant="body" color={colors.textSecondary} style={styles.copy}>
          Ta VMA ne correspond pas à ton niveau actuel ? Tu peux la modifier à tout moment. Les
          allures de tes prochaines séances s&apos;adapteront en fonction de ta nouvelle VMA.
        </AppText>
        <View style={styles.inputRow}>
          <TextInput
            value={value}
            onChangeText={setValue}
            keyboardType="decimal-pad"
            style={styles.input}
          />
          <AppText variant="body" color={colors.textSecondary}>
            km/h
          </AppText>
        </View>
        <Button label="Enregistrer" onPress={save} />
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
    padding: spacing.xxl,
  },
  copy: {
    lineHeight: 18,
    marginBottom: spacing.xxl,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: colors.textFaint,
    borderRadius: 6,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xxl,
  },
  input: {
    flex: 1,
    paddingVertical: spacing.lg,
    fontFamily: fontFamily.bold,
    fontSize: fontSize.lg,
    color: colors.textPrimary,
  },
});
