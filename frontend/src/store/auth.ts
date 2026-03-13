import { create } from 'zustand';
import { api } from '@/lib/api';

type User = {
  sub: string;
  username: string;
  email: string;
} | null;

type AuthState = {
  token: string | null;
  user: User;
  initialized: boolean;
  setAuth: (token: string, user?: User) => void;
  logout: () => void;
  loadToken: () => Promise<void>;
};

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  initialized: false,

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

    set({ token: null, user: null, initialized: true });
  },

  loadToken: async () => {
    if (typeof window === 'undefined') {
      set({ initialized: true });
      return;
    }

    const token = localStorage.getItem('access_token');

    if (!token) {
      set({ token: null, user: null, initialized: true });
      return;
    }

    try {
      const res = await api.get('/auth/me', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      set({
        token,
        user: {
          sub: res.data.id,
          username: res.data.username,
          email: res.data.email,
        },
        initialized: true,
      });

      localStorage.setItem(
        'auth_user',
        JSON.stringify({
          sub: res.data.id,
          username: res.data.username,
          email: res.data.email,
        }),
      );
    } catch {
      localStorage.removeItem('access_token');
      localStorage.removeItem('auth_user');
      set({ token: null, user: null, initialized: true });
    }
  },
}));