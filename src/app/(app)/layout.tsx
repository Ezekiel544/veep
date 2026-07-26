import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { getSessionUser } from '@/lib/auth';
import SidebarNav from '@/components/SidebarNav';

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
      <aside style={{ width: 220, background: '#04040a', borderRight: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', position: 'fixed', top: 0, left: 0, bottom: 0, zIndex: 100 }}>
        <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '20px 18px 16px', borderBottom: '1px solid rgba(255,255,255,0.05)', textDecoration: 'none' }}>
          <div style={{ width: 30, height: 30, borderRadius: 7, background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#fff', boxShadow: '0 0 15px rgba(99,102,241,0.3)' }}>
            V2
          </div>
          <div>
            <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, fontWeight: 700, color: '#fff' }}>Vet2Mploy</div>
            <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.2)', letterSpacing: '.08em', textTransform: 'uppercase' }}>
              {(user as any).company?.name ?? 'Platform'}
            </div>
          </div>
        </a>
        <div style={{ padding: '12px 8px', flex: 1, overflowY: 'auto' }}>
          <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.15)', letterSpacing: '.14em', textTransform: 'uppercase', padding: '4px 10px', marginBottom: 4, fontFamily: "'JetBrains Mono',monospace" }}>
            Navigation
          </div>
          <SidebarNav items={nav} />
        </div>
        <div style={{ padding: '14px 10px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', marginBottom: 8 }}>
            <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: '#fff', flexShrink: 0 }}>
              {user.name?.substring(0, 2).toUpperCase()}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.7)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.name}</div>
              <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.25)', textTransform: 'capitalize' }}>{user.status?.toLowerCase()}</div>
            </div>
          </div>
          <form method="POST" action="/api/auth/logout">
            <button
              type="submit"
              className="hover-link"
              style={{ width: '100%', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 6, padding: 7, fontSize: 11, color: 'rgba(255,255,255,0.25)' }}
            >
              Sign out
            </button>
          </form>
        </div>
      </aside>
      <main style={{ marginLeft: 220, flex: 1, minHeight: '100vh', padding: '32px 36px' }}>{children}</main>
    </div>
  );
}
