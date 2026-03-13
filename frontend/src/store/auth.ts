import { create } from 'zustand';

type User = {
  sub: string;
  username: string;
  email: string;
} | null;

type AuthState = {
  token: string | null;
  user: User;
  setAuth: (token: string, user?: User) => void;
  logout: () => void;
  loadToken: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,

  setAuth: (token, user = null) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('access_token', token);
    }

    set({ token, user });
  },

  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('access_token');
    }

    set({ token: null, user: null });
  },

  loadToken: () => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('access_token');
      if (token) {
        set({ token });
      }
    }
  },
}));