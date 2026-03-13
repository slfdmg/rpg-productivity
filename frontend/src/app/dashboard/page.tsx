'use client';

import Link from 'next/link';

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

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