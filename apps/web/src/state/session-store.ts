'use client';

import {
  sampleProfiles,
  type Profile,
  type UserRole,
} from '@immigrant-classroom/domain-model';
import { create } from 'zustand';

const defaultProfile = sampleProfiles.find((profile) => profile.role === 'student')!;

interface SessionState {
  profile: Profile;
  setProfile: (profile: Profile) => void;
  setRole: (role: UserRole) => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  profile: defaultProfile,
  setProfile: (profile) => set({ profile }),
  setRole: (role) =>
    set((state) => {
      const nextProfile = sampleProfiles.find((profile) => profile.role === role) ?? state.profile;
      return { profile: nextProfile };
    }),
}));

export const getAvailableProfiles = () => sampleProfiles;
