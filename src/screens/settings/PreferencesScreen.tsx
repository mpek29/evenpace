import { View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { colors } from '@/design';
import { ListRow, ScreenHeader } from '@/ui';
import type { SettingsStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<SettingsStackParamList, 'Preferences'>;

export function PreferencesScreen({ navigation }: Props) {
  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <ScreenHeader title="Mes préférences" onBack={() => navigation.goBack()} />
      <ListRow title="Langue" subtitle="français" showChevron />
      <ListRow title="Unités" subtitle="Métrique (m, km)" showChevron />
      <ListRow title="Thème" subtitle="Clair" showChevron />
    </View>
  );
}
