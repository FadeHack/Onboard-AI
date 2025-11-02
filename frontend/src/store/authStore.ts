// src/store/authStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type AuthState = {
  token: string | null;
  isAuthenticated: boolean;
  userType: 'admin' | 'employee' | null;
  setToken: (token: string, userType: 'admin' | 'employee') => void;
  clearAuth: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      isAuthenticated: false,
      userType: null,
      setToken: (token, userType) =>
        set({
          token,
          userType,
          isAuthenticated: true,
        }),
      clearAuth: () =>
        set({
          token: null,
          userType: null,
          isAuthenticated: false,
        }),
    }),
    {
      name: 'auth-storage', // Name for the local storage item
    }
  )
);