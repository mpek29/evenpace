import type { NavigatorScreenParams } from '@react-navigation/native';

export type OnboardingStackParamList = {
  OnboardingSlides: undefined;
  Login: undefined;
};

export type SettingsStackParamList = {
  SettingsHome: undefined;
  Preferences: undefined;
  EditVma: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Planning: undefined;
  Stats: undefined;
  Settings: NavigatorScreenParams<SettingsStackParamList>;
};

export type WizardStackParamList = {
  Recap: undefined;
  Goal: undefined;
  Race: undefined;
  Duration: undefined;
  Chrono: undefined;
  SuperProjet: undefined;
  Fitness: undefined;
  Rhythm: undefined;
  Evaluation: undefined;
};

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: NavigatorScreenParams<OnboardingStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
  Wizard: NavigatorScreenParams<WizardStackParamList>;
  SessionDetail: { sessionDate: string };
};

declare global {
  namespace ReactNavigation {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type -- React Navigation's own typing pattern.
    interface RootParamList extends RootStackParamList {}
  }
}
