'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function SidebarNav({
  items,
  onNavigate,
}: {
  items: [string, string, string][];
  onNavigate?: () => void;
}) {
  const path = usePathname();

  return (
    <>
      {items.map(([ic, label, href]) => {
        const isActive = path === href || path.startsWith(href + '/');
        return (
          <Link
            key={label}
            href={href}
            onClick={onNavigate}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '9px 10px',
              borderRadius: 7,
              fontSize: 12,
              textDecoration: 'none',
              marginBottom: 2,
              background: isActive ? 'rgba(99,102,241,0.12)' : undefined,
              color: isActive ? '#a5b4fc' : 'rgba(255,255,255,0.3)',
              border: isActive ? '1px solid rgba(99,102,241,0.15)' : '1px solid transparent',
            }}
          >
            <span style={{ fontSize: 14 }}>{ic}</span>
            {label}
          </Link>
        );
      })}
    </>
  );
}