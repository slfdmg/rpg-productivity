import { AuthGuard } from '@/components/auth-guard';
import { Sidebar } from '@/components/sidebar';

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-black text-white lg:flex">
        <Sidebar />
        <div className="flex-1">{children}</div>
      </div>
    </AuthGuard>
  );
}