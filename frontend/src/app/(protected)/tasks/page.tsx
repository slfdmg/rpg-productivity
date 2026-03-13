'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

type Task = {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
};

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const loadTasks = async () => {
    try {
      setError('');
      const res = await api.get('/tasks');
      setTasks(res.data);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Не удалось загрузить задачи');
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const createTask = async () => {
    if (!title.trim()) return;

    try {
      setError('');
      await api.post('/tasks', {
        title,
        description,
      });

      setTitle('');
      setDescription('');
      loadTasks();
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Не удалось создать задачу');
    }
  };

  const completeTask = async (id: string) => {
    try {
      setError('');
      await api.patch(`/tasks/${id}/complete`);
      loadTasks();
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Не удалось завершить задачу');
    }
  };

  const deleteTask = async (id: string) => {
    try {
      setError('');
      await api.delete(`/tasks/${id}`);
      loadTasks();
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Не удалось удалить задачу');
    }
  };

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-6">Задачи</h1>

      <div className="mb-6 space-y-3">
        <input
          className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3"
          placeholder="Название задачи"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3"
          placeholder="Описание"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button
          onClick={createTask}
          className="bg-white text-black px-6 py-3 rounded-lg"
        >
          Создать задачу
        </button>

        {error ? <p className="text-sm text-red-400">{error}</p> : null}
      </div>

      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="border border-zinc-800 rounded-lg p-4 flex justify-between items-center"
          >
            <div>
              <h2
                className={`font-semibold ${
                  task.completed ? 'line-through text-zinc-500' : ''
                }`}
              >
                {task.title}
              </h2>
              {task.description && (
                <p className="text-sm text-zinc-400">{task.description}</p>
              )}
            </div>

            <div className="flex gap-2">
              {!task.completed && (
                <button
                  onClick={() => completeTask(task.id)}
                  className="bg-green-600 px-3 py-1 rounded"
                >
                  ✓
                </button>
              )}

              <button
                onClick={() => deleteTask(task.id)}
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