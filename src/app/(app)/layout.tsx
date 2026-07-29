import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { getSessionUser } from '@/lib/auth';
import AppSidebar from '@/components/AppSidebar';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser(cookies());
  if (!user) redirect('/login');

  const isEmployer = user.role === 'EMPLOYER';
  const isAdmin = user.role === 'ADMIN';

  const nav: [string, string, string][] = isAdmin
    ? [
        ['📊', 'Dashboard', '/dashboard'],
        ['👥', 'Users', '/admin'],
        ['🏢', 'Companies', '/admin'],
        ['📋', 'Tasks', '/admin'],
      ]
    : isEmployer
    ? [
        ['📊', 'Dashboard', '/dashboard'],
        ['🔍', 'Candidates', '/employer'],
        ['📋', 'Reports', '/employer'],
      ]
    : [
        ['📊', 'Dashboard', '/dashboard'],
        ['🏢', 'Workspace', '/workspace'],
        ['📋', 'My Tasks', '/tasks'],
        ['📁', 'Evidence', '/evidence'],
        ['👤', 'Profile', '/profile'],
      ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#06060e' }}>
      <AppSidebar
        nav={nav}
        userName={user.name ?? ''}
        userStatus={user.status ?? ''}
        companyLabel={(user as any).company?.name ?? 'Platform'}
      />
      <main className="app-main">{children}</main>
    </div>
  );
}