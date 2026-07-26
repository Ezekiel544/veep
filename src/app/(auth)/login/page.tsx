import type { Metadata } from 'next';
import Link from 'next/link';
import LoginForm from './LoginForm';

export const metadata: Metadata = { title: 'Sign In — Vet2Mploy' };

export default function LoginPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(160deg,#07070f,#0d0820)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 5%', position: 'relative', overflow: 'hidden' }}>
      <div className="orb" style={{ width: 400, height: 400, background: 'radial-gradient(circle,rgba(139,92,246,0.12),transparent 70%)', top: -80, right: -40 }} />
      <div style={{ width: '100%', maxWidth: 420 }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginBottom: 28 }}>
            <div style={{ width: 36, height: 36, borderRadius: 9, background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: '#fff' }}>
              V2
            </div>
            <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 18, fontWeight: 700, color: '#fff' }}>Vet2Mploy</span>
          </Link>
          <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 24, fontWeight: 700, color: '#fff', marginBottom: 6 }}>Welcome back</h1>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.3)' }}>Sign in to your account</p>
        </div>

        <LoginForm />

        <p style={{ textAlign: 'center', marginTop: 20, fontSize: 12, color: 'rgba(255,255,255,0.25)' }}>
          No account?{' '}
          <Link href="/register" style={{ color: '#818cf8' }}>
            Apply now — it&apos;s free
          </Link>
        </p>
      </div>
    </div>
  );
}
