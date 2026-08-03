import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { colors, fontFamily } from '@/design';
import { useOnboardingStore } from '@/state';
import { AppText } from '@/ui';
import type { RootStackParamList } from '@/navigation/types';

const SPLASH_DURATION_MS = 1100;

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export function SplashScreen({ navigation }: Props) {
  const hasSeenOnboarding = useOnboardingStore((s) => s.hasSeenOnboarding);
  const isAuthenticated = useOnboardingStore((s) => s.isAuthenticated);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (hasSeenOnboarding && isAuthenticated) {
        navigation.reset({ index: 0, routes: [{ name: 'Main' }] });
      } else {
        navigation.reset({
          index: 0,
          routes: [
            {
              name: 'Onboarding',
              params: { screen: hasSeenOnboarding ? 'Login' : 'OnboardingSlides' },
            },
          ],
        });
      }
    }, SPLASH_DURATION_MS);
    return () => clearTimeout(timer);
  }, [hasSeenOnboarding, isAuthenticated, navigation]);

  return (
    <View style={styles.container}>
      {/* Overrides App.tsx's default "dark" style; dark icons would be invisible here. */}
      <StatusBar style="light" />
      <AppText variant="wordmark">EVENPACE</AppText>
      <AppText style={styles.tagline}>STEADY PACE · EVERY SPORT</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.splash,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  tagline: {
    color: 'rgba(255,255,255,0.7)',
    fontFamily: fontFamily.semiBold,
    fontSize: 11,
    letterSpacing: 3,
  },
});
