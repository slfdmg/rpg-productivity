'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

type StatsResponse = {
  user: {
    id: string;
    email: string;
    username: string;
    createdAt: string;
  };
  character: {
    xp: number;
    level: number;
  };
  stats: {
    totalTasks: number;
    completedTasks: number;
    pendingTasks: number;
    totalHabits: number;
    totalJournalEntries: number;
    totalGoals: number;
    completedGoals: number;
    totalAchievements: number;
    topHabitStreak: number;
    topHabitName: string | null;
  };
  achievements: Array<{
    id: string;
    unlockedAt: string;
    achievement: {
      id: string;
      title: string;
      description: string;
    };
  }>;
};

export default function CharacterPage() {
  const [data, setData] = useState<StatsResponse | null>(null);

  const loadStats = async () => {
    const res = await api.get('/stats/me');
    setData(res.data);
  };

  useEffect(() => {
    loadStats();
  }, []);

  if (!data) {
    return (
      <main className="min-h-screen bg-black text-white p-8">
        <p>Загрузка...</p>
      </main>
    );
  }

  const { user, character, stats, achievements } = data;
  const nextLevelXp = character.level * character.level * 100;
  const progressPercent = Math.min(
    100,
    Math.round((character.xp / nextLevelXp) * 100),
  );

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-6">Персонаж</h1>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
          <h2 className="text-2xl font-semibold">{user.username}</h2>
          <p className="text-zinc-400 mt-1">{user.email}</p>

          <div className="mt-6 space-y-3">
            <p className="text-lg">Уровень: {character.level}</p>
            <p className="text-lg">XP: {character.xp}</p>

            <div className="mt-2 h-3 w-full rounded-full bg-zinc-800">
              <div
                className="h-3 rounded-full bg-white"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <p className="text-sm text-zinc-400">
              До следующего уровня: {nextLevelXp} XP
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
          <h2 className="text-2xl font-semibold mb-4">Статистика</h2>

          <div className="space-y-2 text-zinc-300">
            <p>Всего задач: {stats.totalTasks}</p>
            <p>Выполнено задач: {stats.completedTasks}</p>
            <p>Невыполнено задач: {stats.pendingTasks}</p>
            <p>Привычек: {stats.totalHabits}</p>
            <p>Записей в дневнике: {stats.totalJournalEntries}</p>
            <p>Целей: {stats.totalGoals}</p>
            <p>Завершённых целей: {stats.completedGoals}</p>
            <p>Достижений: {stats.totalAchievements}</p>
            <p>
              Лучшая привычка:{' '}
              {stats.topHabitName
                ? `${stats.topHabitName} (${stats.topHabitStreak})`
                : 'нет'}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
        <h2 className="text-2xl font-semibold mb-4">Достижения</h2>

        <div className="space-y-3">
          {achievements.length === 0 ? (
            <p className="text-zinc-400">Пока нет достижений</p>
          ) : (
            achievements.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-zinc-800 bg-zinc-900 p-4"
              >
                <h3 className="font-semibold">{item.achievement.title}</h3>
                <p className="text-sm text-zinc-400">
                  {item.achievement.description}
                </p>
                <p className="text-xs text-zinc-500 mt-2">
                  Открыто: {new Date(item.unlockedAt).toLocaleString()}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}