import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { EditVmaScreen } from '@/screens/settings/EditVmaScreen';
import { PreferencesScreen } from '@/screens/settings/PreferencesScreen';
import { SettingsScreen } from '@/screens/settings/SettingsScreen';
import type { SettingsStackParamList } from './types';

const Stack = createNativeStackNavigator<SettingsStackParamList>();

export function SettingsNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SettingsHome" component={SettingsScreen} />
      <Stack.Screen name="Preferences" component={PreferencesScreen} />
      <Stack.Screen name="EditVma" component={EditVmaScreen} />
    </Stack.Navigator>
  );
}
