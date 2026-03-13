'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

type Habit = {
  id: string;
  name: string;
  streak: number;
  lastCompletedAt?: string | null;
};

export default function HabitsPage() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [name, setName] = useState('');

  const loadHabits = async () => {
    const res = await api.get('/habits');
    setHabits(res.data);
  };

  useEffect(() => {
    loadHabits();
  }, []);

  const createHabit = async () => {
    if (!name.trim()) return;

    await api.post('/habits', { name });
    setName('');
    loadHabits();
  };

  const completeHabit = async (id: string) => {
    await api.patch(`/habits/${id}/complete`);
    loadHabits();
  };

  const deleteHabit = async (id: string) => {
    await api.delete(`/habits/${id}`);
    loadHabits();
  };

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-6">Привычки</h1>

      <div className="mb-6 space-y-3">
        <input
          className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3"
          placeholder="Название привычки"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button
          onClick={createHabit}
          className="bg-white text-black px-6 py-3 rounded-lg"
        >
          Создать привычку
        </button>
      </div>

      <div className="space-y-3">
        {habits.map((habit) => (
          <div
            key={habit.id}
            className="border border-zinc-800 rounded-lg p-4 flex justify-between items-center"
          >
            <div>
              <h2 className="font-semibold">{habit.name}</h2>
              <p className="text-sm text-zinc-400">Streak: {habit.streak}</p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => completeHabit(habit.id)}
                className="bg-green-600 px-3 py-1 rounded"
              >
                ✓
              </button>

              <button
                onClick={() => deleteHabit(habit.id)}
                className="bg-red-600 px-3 py-1 rounded"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}