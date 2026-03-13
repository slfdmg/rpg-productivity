'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth';

const links = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/tasks', label: 'Задачи' },
  { href: '/habits', label: 'Привычки' },
  { href: '/journal', label: 'Дневник' },
  { href: '/goals', label: 'Цели' },
  { href: '/character', label: 'Персонаж' },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <aside className="w-full lg:w-64 border-r border-zinc-800 bg-zinc-950 p-4 lg:min-h-screen">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-white">RPG Journal</h1>
        {user ? (
          <p className="mt-2 text-sm text-zinc-400">{user.username}</p>
        ) : null}
      </div>

      <nav className="space-y-2">
        {links.map((link) => {
          const active = pathname === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`block rounded-lg px-4 py-3 transition ${
                active
                  ? 'bg-white text-black'
                  : 'bg-zinc-900 text-white hover:bg-zinc-800'
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      <button
        onClick={handleLogout}
        className="mt-6 w-full rounded-lg bg-red-600 px-4 py-3 text-white"
      >
        Выйти
      </button>
    </aside>
  );
}