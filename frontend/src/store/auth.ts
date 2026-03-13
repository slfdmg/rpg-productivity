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
      if (user) {
        localStorage.setItem('auth_user', JSON.stringify(user));
      }
    }

    set({ token, user });
  },

  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('access_token');
      localStorage.removeItem('auth_user');
    }

    set({ token: null, user: null });
  },

  loadToken: () => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('access_token');
      const rawUser = localStorage.getItem('auth_user');

      set({
        token: token || null,
        user: rawUser ? JSON.parse(rawUser) : null,
      });
    }
  },
}));