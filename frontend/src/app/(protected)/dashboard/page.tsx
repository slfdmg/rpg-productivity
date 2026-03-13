'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

type DashboardStats = {
  user: {
    username: string;
  };
  character: {
    xp: number;
    level: number;
  };
  stats: {
    totalTasks: number;
    completedTasks: number;
    totalHabits: number;
    totalJournalEntries: number;
    totalGoals: number;
    totalAchievements: number;
  };
};

export default function DashboardPage() {
  const [data, setData] = useState<DashboardStats | null>(null);

  const loadStats = async () => {
    const res = await api.get('/stats/me');
    setData(res.data);
  };

  useEffect(() => {
    loadStats();
  }, []);

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      {data ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 mb-8">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
            <p className="text-zinc-400 text-sm">Пользователь</p>
            <p className="text-2xl font-semibold mt-2">{data.user.username}</p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
            <p className="text-zinc-400 text-sm">Уровень</p>
            <p className="text-2xl font-semibold mt-2">{data.character.level}</p>
            <p className="text-sm text-zinc-500 mt-1">XP: {data.character.xp}</p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
            <p className="text-zinc-400 text-sm">Задачи</p>
            <p className="text-2xl font-semibold mt-2">
              {data.stats.completedTasks} / {data.stats.totalTasks}
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
            <p className="text-zinc-400 text-sm">Привычки</p>
            <p className="text-2xl font-semibold mt-2">{data.stats.totalHabits}</p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
            <p className="text-zinc-400 text-sm">Записи дневника</p>
            <p className="text-2xl font-semibold mt-2">
              {data.stats.totalJournalEntries}
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
            <p className="text-zinc-400 text-sm">Достижения</p>
            <p className="text-2xl font-semibold mt-2">
              {data.stats.totalAchievements}
            </p>
          </div>
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Link href="/tasks" className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
          Задачи
        </Link>
        <Link href="/habits" className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
          Привычки
        </Link>
        <Link href="/journal" className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
          Дневник
        </Link>
        <Link href="/goals" className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
          Цели
        </Link>
        <Link href="/character" className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
          Персонаж
        </Link>
      </div>
    </main>
  );
}