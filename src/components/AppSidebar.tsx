'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import SidebarNav from '@/components/SidebarNav';

export default function AppSidebar({
  nav,
  userName,
  userStatus,
  companyLabel,
}: {
  nav: [string, string, string][];
  userName: string;
  userStatus: string;
  companyLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the drawer automatically whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const initials = userName?.substring(0, 2).toUpperCase() ?? '';

  return (
    <>
      {/* Mobile-only top bar with hamburger trigger */}
      <div className="app-topbar-mobile">
        <button
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          style={{ background: 'none', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 6, padding: 7, display: 'flex', flexDirection: 'column', gap: 4, width: 34 }}
        >
          <span style={{ display: 'block', width: 14, height: 1, background: 'rgba(255,255,255,0.6)' }} />
          <span style={{ display: 'block', width: 14, height: 1, background: 'rgba(255,255,255,0.6)' }} />
          <span style={{ display: 'block', width: 14, height: 1, background: 'rgba(255,255,255,0.6)' }} />
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 26, height: 26, borderRadius: 6, background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: '#fff' }}>
            V2
          </div>
          <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, fontWeight: 700, color: '#fff' }}>Vet2Mploy</span>
        </div>
      </div>

      {/* Backdrop, mobile only, tap to close */}
      <div className={`app-sidebar-overlay${open ? ' open' : ''}`} onClick={() => setOpen(false)} />

      <aside className={`app-sidebar${open ? ' open' : ''}`}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 18px 16px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
            <div style={{ width: 30, height: 30, borderRadius: 7, background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#fff', boxShadow: '0 0 15px rgba(99,102,241,0.3)' }}>
              V2
            </div>
            <div>
              <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, fontWeight: 700, color: '#fff' }}>Vet2Mploy</div>
              <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.2)', letterSpacing: '.08em', textTransform: 'uppercase' }}>{companyLabel}</div>
            </div>
          </a>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="app-sidebar-close"
            style={{ background: 'none', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 6, width: 28, height: 28, color: 'rgba(255,255,255,0.4)', fontSize: 14, lineHeight: 1 }}
          >
            ✕
          </button>
        </div>

        <div style={{ padding: '12px 8px', flex: 1, overflowY: 'auto' }}>
          <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.15)', letterSpacing: '.14em', textTransform: 'uppercase', padding: '4px 10px', marginBottom: 4, fontFamily: "'JetBrains Mono',monospace" }}>
            Navigation
          </div>
          <SidebarNav items={nav} onNavigate={() => setOpen(false)} />
        </div>

        <div style={{ padding: '14px 10px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', marginBottom: 8 }}>
            <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: '#fff', flexShrink: 0 }}>
              {initials}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.7)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{userName}</div>
              <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.25)', textTransform: 'capitalize' }}>{userStatus?.toLowerCase()}</div>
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
    </>
  );
}