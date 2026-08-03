import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { appStorage } from '@/platform/storage';

interface OnboardingState {
  hasSeenOnboarding: boolean;
  isAuthenticated: boolean;
  completeOnboarding: () => void;
  signIn: () => void;
  signOut: () => void;
}

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      hasSeenOnboarding: false,
      isAuthenticated: false,
      completeOnboarding: () => set({ hasSeenOnboarding: true }),
      signIn: () => set({ isAuthenticated: true }),
      signOut: () => set({ isAuthenticated: false }),
    }),
    {
      name: 'evenpace/onboarding',
      storage: createJSONStorage(() => appStorage),
    },
  ),
);
