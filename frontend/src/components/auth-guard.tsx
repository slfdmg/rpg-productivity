'use client';

import { useAuthStore } from '@/store/auth';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const token = useAuthStore((state) => state.token);
  const loadToken = useAuthStore((state) => state.loadToken);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    loadToken();
    setReady(true);
  }, [loadToken]);

  useEffect(() => {
    if (ready && !token) {
      router.push('/login');
    }
  }, [ready, token, router]);

  if (!ready || !token) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <p>Загрузка...</p>
      </div>
    );
  }

  return <>{children}</>;
}