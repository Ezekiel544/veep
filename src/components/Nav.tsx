'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/for-employers', label: 'For Employers' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
];

export default function Nav() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const s = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', s, { passive: true });
    return () => window.removeEventListener('scroll', s);
  }, []);

  const active = (h: string) => (h === '/' ? path === '/' : path.startsWith(h));

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 500,
          height: 'var(--nav)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 5%',
          transition: 'all .3s',
          background: scrolled ? 'rgba(7,7,15,0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
        }}
      >
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 11,
              fontWeight: 700,
              color: '#fff',
              boxShadow: '0 0 20px rgba(99,102,241,0.4)',
            }}
          >
            V2
          </div>
          <div>
            <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, fontWeight: 700, color: '#fff', letterSpacing: '-.01em' }}>
              Vet2Mploy
            </div>
            <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.2)', letterSpacing: '.1em', textTransform: 'uppercase' }}>
              by Phexara Ltd
            </div>
          </div>
        </Link>

        <div className="nav-desktop-links" style={{ gap: 24, alignItems: 'center' }}>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="nav-link"
              style={{ fontSize: 12, color: active(l.href) ? '#fff' : 'rgba(255,255,255,0.4)', letterSpacing: '.01em', position: 'relative', paddingBottom: 2 }}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <Link href="/login" className="nav-desktop-links" style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', padding: '8px 14px' }}>
            Sign in
          </Link>
          <Link href="/register" className="btn btn-primary nav-desktop-cta" style={{ fontSize: 11, padding: '8px 18px', borderRadius: 7 }}>
            Get started
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="nav-hamburger"
            style={{
              background: 'none',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 6,
              padding: 7,
              flexDirection: 'column',
              gap: 4,
              width: 34,
            }}
          >
            <span
              style={{
                display: 'block',
                width: 14,
                height: 1,
                background: 'rgba(255,255,255,0.5)',
                transition: 'all .3s',
                transform: open ? 'rotate(45deg) translate(3px,3px)' : undefined,
              }}
            />
            <span style={{ display: 'block', width: 14, height: 1, background: 'rgba(255,255,255,0.5)', opacity: open ? 0 : 1 }} />
            <span
              style={{
                display: 'block',
                width: 14,
                height: 1,
                background: 'rgba(255,255,255,0.5)',
                transition: 'all .3s',
                transform: open ? 'rotate(-45deg) translate(3px,-3px)' : undefined,
              }}
            />
          </button>
        </div>
      </nav>

      {open && (
        <div
          className="nav-mobile-menu"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 499,
            background: 'rgba(7,7,15,0.98)',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            padding: '5%',
            paddingTop: 'calc(var(--nav) + 24px)',
            overflowY: 'auto',
          }}
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: '2rem', fontWeight: 700, color: '#fff', padding: '.5rem 0', display: 'block' }}
            >
              {l.label}
            </Link>
          ))}
          <div style={{ display: 'flex', flexWrap: 'nowrap', gap: 10, marginTop: '2rem' }}>
            <Link
              href="/login"
              className="btn btn-ghost"
              onClick={() => setOpen(false)}
              style={{ flex: 1, justifyContent: 'center', whiteSpace: 'nowrap' }}
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="btn btn-primary"
              onClick={() => setOpen(false)}
              style={{ flex: 1, justifyContent: 'center', whiteSpace: 'nowrap' }}
            >
              Get started
            </Link>
          </div>
        </div>
      )}
    </>
  );
}