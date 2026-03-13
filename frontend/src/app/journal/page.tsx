'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

type JournalEntry = {
  id: string;
  content: string;
  mood: number;
  date: string;
};

export default function JournalPage() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [content, setContent] = useState('');
  const [mood, setMood] = useState(3);
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));

  const loadEntries = async () => {
    const res = await api.get('/journal');
    setEntries(res.data);
  };

  useEffect(() => {
    loadEntries();
  }, []);

  const createEntry = async () => {
    if (!content.trim()) return;

    await api.post('/journal', {
      content,
      mood,
      date: new Date(date).toISOString(),
    });

    setContent('');
    setMood(3);
    setDate(new Date().toISOString().slice(0, 10));
    loadEntries();
  };

  const deleteEntry = async (id: string) => {
    await api.delete(`/journal/${id}`);
    loadEntries();
  };

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-6">Дневник</h1>

      <div className="mb-6 space-y-3 rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
        <textarea
          className="w-full min-h-32 bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3"
          placeholder="Что произошло сегодня?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <div className="flex flex-col gap-3 md:flex-row">
          <input
            type="date"
            className="bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <select
            className="bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3"
            value={mood}
            onChange={(e) => setMood(Number(e.target.value))}
          >
            <option value={1}>1 - Очень плохо</option>
            <option value={2}>2 - Плохо</option>
            <option value={3}>3 - Нормально</option>
            <option value={4}>4 - Хорошо</option>
            <option value={5}>5 - Отлично</option>
          </select>
        </div>

        <button
          onClick={createEntry}
          className="bg-white text-black px-6 py-3 rounded-lg"
        >
          Сохранить запись
        </button>
      </div>

      <div className="space-y-3">
        {entries.map((entry) => (
          <div
            key={entry.id}
            className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-zinc-400">
                  {new Date(entry.date).toLocaleDateString()}
                </p>
                <p className="text-sm text-zinc-400">Настроение: {entry.mood}/5</p>
                <p className="mt-3 whitespace-pre-wrap">{entry.content}</p>
              </div>

              <button
                onClick={() => deleteEntry(entry.id)}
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