'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { useAuthStore } from '@/store/auth';

export default function RegisterPage() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const response = await api.post('/auth/register', {
        email,
        username,
        password,
      });

      setAuth(response.data.access_token, {
        sub: response.data.user.id,
        username: response.data.user.username,
        email: response.data.user.email,
});
      router.push('/dashboard');
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-4">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-950 p-6 space-y-4"
      >
        <h1 className="text-2xl font-bold">Регистрация</h1>

        <input
          className="w-full rounded-lg bg-zinc-900 border border-zinc-800 px-4 py-3"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full rounded-lg bg-zinc-900 border border-zinc-800 px-4 py-3"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          className="w-full rounded-lg bg-zinc-900 border border-zinc-800 px-4 py-3"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error ? <p className="text-red-400 text-sm">{error}</p> : null}

        <button
          type="submit"
          className="w-full rounded-lg bg-white text-black py-3 font-medium"
        >
          Создать аккаунт
        </button>
      </form>
    </main>
  );
}