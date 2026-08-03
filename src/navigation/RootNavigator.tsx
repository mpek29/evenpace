import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { SessionDetailScreen } from '@/screens/home/SessionDetailScreen';
import { SplashScreen } from '@/screens/onboarding/SplashScreen';
import type { RootStackParamList } from './types';
import { MainTabs } from './MainTabs';
import { OnboardingNavigator } from './OnboardingNavigator';
import { WizardNavigator } from './WizardNavigator';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingNavigator} />
      <Stack.Screen name="Main" component={MainTabs} />
      <Stack.Screen name="Wizard" component={WizardNavigator} options={{ presentation: 'modal' }} />
      <Stack.Screen
        name="SessionDetail"
        component={SessionDetailScreen}
        options={{ presentation: 'card' }}
      />
    </Stack.Navigator>
  );
}
