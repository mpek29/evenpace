import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { appStorage } from '@/platform/storage';

interface ProfileState {
  name: string;
  email: string;
  vmaKmH: number;
  setVma: (vmaKmH: number) => void;
}

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      name: 'Florian PASCO',
      email: 'florian.pasco1@gmail.com',
      vmaKmH: 14.79,
      setVma: (vmaKmH) => set({ vmaKmH }),
    }),
    {
      name: 'evenpace/profile',
      storage: createJSONStorage(() => appStorage),
    },
  ),
);
