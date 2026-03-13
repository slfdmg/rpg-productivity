import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-4">
      <div className="text-center max-w-xl">
        <h1 className="text-5xl font-bold">RPG Productivity Journal</h1>
        <p className="mt-4 text-zinc-400">
          Геймифицированный ежедневник для задач, привычек, целей и прогресса.
        </p>

        <div className="mt-8 flex items-center justify-center gap-4">
          <Link
            href="/login"
            className="rounded-lg bg-white px-6 py-3 text-black font-medium"
          >
            Войти
          </Link>
          <Link
            href="/register"
            className="rounded-lg border border-zinc-700 px-6 py-3 text-white"
          >
            Регистрация
          </Link>
        </div>
      </div>
    </main>
  );
}