'use client';

import { useAuthStore } from '@/store/auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const token = useAuthStore((state) => state.token);
  const initialized = useAuthStore((state) => state.initialized);
  const loadToken = useAuthStore((state) => state.loadToken);

  useEffect(() => {
    loadToken();
  }, [loadToken]);

  useEffect(() => {
    if (initialized && !token) {
      router.push('/login');
    }
  }, [initialized, token, router]);

  if (!initialized) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <p>Загрузка...</p>
      </div>
    );
  }

  if (!token) {
    return null;
  }

  return <>{children}</>;
}