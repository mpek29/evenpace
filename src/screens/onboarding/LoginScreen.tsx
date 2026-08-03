import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';

import { colors, fontFamily, fontSize, spacing, wordmarkStyle } from '@/design';
import { AppleLogo, GoogleLogo } from '@/icons/brand-logos';
import { useOnboardingStore } from '@/state';
import { AppText, Button } from '@/ui';
import type { OnboardingStackParamList, RootStackParamList } from '@/navigation/types';

type Tab = 'email' | 'mobile';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const [tab, setTab] = useState<Tab>('email');
  const [email, setEmail] = useState('');
  const signIn = useOnboardingStore((s) => s.signIn);
  const completeOnboarding = useOnboardingStore((s) => s.completeOnboarding);

  function enterApp() {
    completeOnboarding();
    signIn();
    navigation
      .getParent<NativeStackNavigationProp<RootStackParamList>>()
      ?.reset({ index: 0, routes: [{ name: 'Main' }] });
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <AppText style={styles.wordmark}>EVENPACE</AppText>
      <AppText variant="title" style={styles.heading}>
        Se connecter
      </AppText>

      <View style={styles.tabs}>
        <Pressable style={styles.tab} onPress={() => setTab('email')}>
          <AppText style={tab === 'email' ? styles.tabLabelActive : styles.tabLabel}>Email</AppText>
          {tab === 'email' && <View style={styles.tabUnderline} />}
        </Pressable>
        <Pressable style={styles.tab} onPress={() => setTab('mobile')}>
          <AppText style={tab === 'mobile' ? styles.tabLabelActive : styles.tabLabel}>
            N° de mobile
          </AppText>
          {tab === 'mobile' && <View style={styles.tabUnderline} />}
        </Pressable>
      </View>

      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder={tab === 'email' ? 'exemple@mail.com' : '06 12 34 56 78'}
        placeholderTextColor={colors.textFaint}
        keyboardType={tab === 'email' ? 'email-address' : 'phone-pad'}
        autoCapitalize="none"
        style={styles.input}
      />

      <Button label="SUIVANT" onPress={enterApp} style={styles.suivant} />

      <Pressable style={styles.socialButton} onPress={enterApp}>
        <GoogleLogo />
        <AppText style={styles.socialLabel}>Continuer avec Google</AppText>
      </Pressable>
      <Pressable style={styles.socialButton} onPress={enterApp}>
        <AppleLogo />
        <AppText style={styles.socialLabel}>Continuer avec Apple</AppText>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: spacing.xxl,
  },
  wordmark: {
    ...wordmarkStyle,
    fontSize: 16,
    color: colors.ink,
    textAlign: 'center',
    marginTop: spacing.xxl,
    marginBottom: spacing.xxl,
  },
  heading: {
    marginBottom: spacing.xl,
  },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 2,
    borderBottomColor: colors.borderLight,
    marginBottom: spacing.lg,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingBottom: spacing.md,
  },
  tabLabel: {
    fontFamily: fontFamily.semiBold,
    fontSize: fontSize.sm,
    color: colors.textFaint,
  },
  tabLabelActive: {
    fontFamily: fontFamily.semiBold,
    fontSize: fontSize.sm,
    color: colors.ink,
  },
  tabUnderline: {
    position: 'absolute',
    bottom: -2,
    height: 2,
    width: '100%',
    backgroundColor: colors.ink,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.textFaint,
    borderRadius: 4,
    padding: spacing.lg,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: colors.ink,
    marginBottom: spacing.lg,
  },
  suivant: {
    marginBottom: spacing.base,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 4,
    paddingVertical: spacing.lg,
    marginBottom: spacing.md,
  },
  socialLabel: {
    fontFamily: fontFamily.semiBold,
    fontSize: fontSize.sm,
    color: colors.ink,
  },
});
