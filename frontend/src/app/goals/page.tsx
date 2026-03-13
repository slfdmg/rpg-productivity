'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

type Goal = {
  id: string;
  title: string;
  description?: string | null;
  period: 'MONTHLY' | 'YEARLY';
  progress: number;
  target: number;
  targetDate?: string | null;
};

export default function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [period, setPeriod] = useState<'MONTHLY' | 'YEARLY'>('MONTHLY');
  const [target, setTarget] = useState(100);
  const [targetDate, setTargetDate] = useState('');

  const loadGoals = async () => {
    const res = await api.get('/goals');
    setGoals(res.data);
  };

  useEffect(() => {
    loadGoals();
  }, []);

  const createGoal = async () => {
    if (!title.trim()) return;

    await api.post('/goals', {
      title,
      description: description || undefined,
      period,
      target,
      targetDate: targetDate ? new Date(targetDate).toISOString() : undefined,
    });

    setTitle('');
    setDescription('');
    setPeriod('MONTHLY');
    setTarget(100);
    setTargetDate('');
    loadGoals();
  };

  const updateProgress = async (goal: Goal, nextProgress: number) => {
    await api.patch(`/goals/${goal.id}`, {
      progress: nextProgress,
    });
    loadGoals();
  };

  const deleteGoal = async (id: string) => {
    await api.delete(`/goals/${id}`);
    loadGoals();
  };

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-6">Цели</h1>

      <div className="mb-6 space-y-3 rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
        <input
          className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3"
          placeholder="Название цели"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3"
          placeholder="Описание"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="grid gap-3 md:grid-cols-3">
          <select
            className="bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3"
            value={period}
            onChange={(e) => setPeriod(e.target.value as 'MONTHLY' | 'YEARLY')}
          >
            <option value="MONTHLY">MONTHLY</option>
            <option value="YEARLY">YEARLY</option>
          </select>

          <input
            type="number"
            className="bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3"
            placeholder="Target"
            value={target}
            onChange={(e) => setTarget(Number(e.target.value))}
          />

          <input
            type="date"
            className="bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
          />
        </div>

        <button
          onClick={createGoal}
          className="bg-white text-black px-6 py-3 rounded-lg"
        >
          Создать цель
        </button>
      </div>

      <div className="space-y-3">
        {goals.map((goal) => {
          const percent = Math.min(
            100,
            Math.round((goal.progress / goal.target) * 100),
          );

          return (
            <div
              key={goal.id}
              className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h2 className="font-semibold">{goal.title}</h2>
                  {goal.description ? (
                    <p className="text-sm text-zinc-400 mt-1">{goal.description}</p>
                  ) : null}

                  <div className="mt-2 text-sm text-zinc-400">
                    <p>Период: {goal.period}</p>
                    <p>
                      Прогресс: {goal.progress} / {goal.target} ({percent}%)
                    </p>
                    {goal.targetDate ? (
                      <p>
                        Дедлайн: {new Date(goal.targetDate).toLocaleDateString()}
                      </p>
                    ) : null}
                  </div>

                  <div className="mt-3 h-3 w-full rounded-full bg-zinc-800">
                    <div
                      className="h-3 rounded-full bg-white"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => updateProgress(goal, goal.progress + 1)}
                    className="bg-green-600 px-3 py-1 rounded"
                  >
                    +1
                  </button>

                  <button
                    onClick={() => deleteGoal(goal.id)}
                    className="bg-red-600 px-3 py-1 rounded"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}