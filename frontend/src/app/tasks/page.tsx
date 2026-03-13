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

  const loadTasks = async () => {
    const res = await api.get('/tasks');
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const createTask = async () => {
    if (!title) return;

    await api.post('/tasks', {
      title,
      description,
    });

    setTitle('');
    setDescription('');
    loadTasks();
  };

  const completeTask = async (id: string) => {
    await api.patch(`/tasks/${id}/complete`);
    loadTasks();
  };

  const deleteTask = async (id: string) => {
    await api.delete(`/tasks/${id}`);
    loadTasks();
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