import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{ background: '#04040a', borderTop: '1px solid rgba(255,255,255,0.05)', padding: '60px 5% 32px' }}>
      <div className="inner">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr',
            gap: 48,
            marginBottom: 48,
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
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
                }}
              >
                V2
              </div>
              <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 16, fontWeight: 700, color: '#fff' }}>Vet2Mploy</span>
            </div>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.25)', lineHeight: 1.8, maxWidth: 260, fontWeight: 300, marginBottom: 16 }}>
              Verifiable Experience Employability Platform. Real professional experience. Real evidence. Employers trust it.
            </p>
            <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, color: 'rgba(255,255,255,0.15)' }}>
              A Phexara Ltd Product · Derby, UK
            </p>
          </div>

          <div>
            <div style={{ fontSize: 9, letterSpacing: '.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.2)', marginBottom: 16 }}>
              Platform
            </div>
            <Link href="/how-it-works" className="flink">How It Works</Link>
            <Link href="/for-employers" className="flink">For Employers</Link>
            <Link href="/about" className="flink">About Us</Link>
            <Link href="/register" className="flink">Get Started</Link>
            <Link href="/login" className="flink">Sign In</Link>
          </div>

          <div>
            <div style={{ fontSize: 9, letterSpacing: '.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.2)', marginBottom: 16 }}>
              Company
            </div>
            <Link href="/blog" className="flink">Blog</Link>
            <Link href="/contact" className="flink">Contact</Link>
            <a href="https://phexara.co.uk" target="_blank" rel="noopener noreferrer" className="flink">Phexara Ltd</a>
          </div>

          <div>
            <div style={{ fontSize: 9, letterSpacing: '.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.2)', marginBottom: 16 }}>
              Available In
            </div>
            <Link href="/register" className="flink">🇬🇧 United Kingdom</Link>
            <Link href="/register" className="flink">🇨🇦 Canada</Link>
            <Link href="/register" className="flink">🇦🇺 Australia</Link>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.05)',
            paddingTop: 24,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.15)' }}>
            © 2026 Phexara Ltd. All rights reserved. Vet2Mploy is a trading name of Phexara Ltd, registered in England and Wales.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#22c55e', animation: 'pulse 2s infinite' }} />
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, color: 'rgba(34,197,94,0.6)' }}>Platform Live</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
