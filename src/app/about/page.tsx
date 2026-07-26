import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata: Metadata = { title: 'About — Vet2Mploy' };

const stats = [
  ['14,000+', 'UK cybersecurity vacancy gap', 'DCMS 2025'],
  ['Millions', 'People locked out globally', 'By the experience paradox'],
  ['£5,000+', 'Average bad hire cost', 'CIPD estimate'],
  ['$34.7M', 'Forage acquisition value', 'Proved the demand'],
];

const principles = [
  ['01', '🔏', 'Evidence over assertion', 'We do not accept claims. Everything on a Vet2Mploy profile happened, was recorded, and can be verified. SHA-256 fingerprints on every document. This is non-negotiable.'],
  ['02', '⚖️', 'Fairness first', 'The experience paradox is structurally unfair. Vet2Mploy exists to give everyone a fair shot regardless of where they studied, where they worked before, or what their CV looks like.'],
  ['03', '🎯', 'Realism without compromise', 'If a company environment does not feel real, we rebuild it. If a manager persona is not believable, it does not ship. Quality is the whole product.'],
  ['04', '🔒', 'Security by design', 'We handle professional performance data. Security is built into every layer of the platform from day one. ICO registered. GDPR compliant.'],
];

const team = [
  ['SA', 'Stanley Akingbola', 'Co-Founder · Cybersecurity', 'MSc Cybersecurity, University of Derby. Builds company environments and signs off all professional content for domain accuracy.', '#6366f1'],
  ['TN', 'Tony', 'AI & Platform Engineer', 'Leads all intelligent persona development and scoring systems. Makes the manager and colleague environments indistinguishable from real workplaces.', '#8b5cf6'],
  ['DV', 'Developer', 'Full Stack', 'Builds the entire platform — candidate workspace, employer portal, evidence pipeline, and cloud infrastructure.', '#a855f7'],
  ['DE', 'Data Engineer', 'Data Architecture', 'Database schema, evidence storage pipeline, scoring architecture. Every verified record flows through systems they design.', '#0f766e'],
  ['DA', 'Data Analyst', 'Analytics', 'Platform performance dashboards, candidate funnel analytics, weekly reporting every Friday.', '#00875a'],
  ['UX', 'UI/UX Designer', 'Design', 'Every screen starts as a Figma spec. Responsible for making Vet2Mploy feel professional and intuitive.', '#7f1d1d'],
  ['DM', 'Digital Marketer', 'Marketing', 'University outreach, employer partnerships, social media presence, content strategy.', '#92400e'],
];

const rightBorder = new Set([0, 1, 2, 4, 5]);

export default function AboutPage() {
  return (
    <>
      <Nav />
      <section style={{ minHeight: '60vh', background: 'linear-gradient(160deg,#07070f,#0d0820)', display: 'flex', alignItems: 'flex-end', padding: 'calc(var(--nav) + 60px) 5% 64px', position: 'relative', overflow: 'hidden' }}>
        <div className="orb" style={{ width: 450, height: 400, background: 'radial-gradient(circle,rgba(99,102,241,0.15),transparent 70%)', top: -80, right: 0 }} />
        <div className="inner" style={{ position: 'relative' }}>
          <div className="eyebrow" data-r>About</div>
          <h1 className="h-xl" style={{ color: '#fff', marginBottom: 8 }} data-r data-d="1">We are building</h1>
          <h1 className="h-xl grad" style={{ marginBottom: 20 }} data-r data-d="2">what comes after the CV.</h1>
          <p className="body" style={{ maxWidth: 560 }} data-r data-d="3">
            Vet2Mploy is a professional readiness platform built by Phexara Ltd in Derby, UK. We give people real, verifiable work
            experience inside structured company environments — and give employers evidence they can trust before they hire.
          </p>
        </div>
      </section>

      <div className="ticker">
        <div className="ticker-inner">
          {[...['Evidence over assertion', '◆', 'Fairness first', '◆', 'Realism without compromise', '◆', 'Security by design', '◆'],
            ...['Evidence over assertion', '◆', 'Fairness first', '◆', 'Realism without compromise', '◆', 'Security by design', '◆']].map((t, i) => (
            <span key={i} className="ticker-item" style={t === '◆' ? { color: 'rgba(139,92,246,0.4)' } : undefined}>{t}</span>
          ))}
        </div>
      </div>

      <section className="section" style={{ background: 'linear-gradient(180deg,#07070f,#0a0a18)' }}>
        <div className="inner grid2">
          <div>
            <div className="eyebrow" data-r>Why We Exist</div>
            <h2 className="h-lg" style={{ marginBottom: 16 }} data-r data-d="1">
              <span style={{ color: '#fff' }}>The experience gap is a </span>
              <span className="grad">structural problem.</span>
            </h2>
            <p className="body" style={{ marginBottom: 16 }} data-r data-d="2">
              The experience gap is one of the biggest barriers to employment in the world. Millions of people are qualified, capable, and
              ready to work — but cannot prove it. Certificates prove knowledge. CVs prove history. Neither proves what an employer
              actually needs: how will this person perform when the work gets real?
            </p>
            <p className="body" data-r data-d="3">
              Vet2Mploy answers that question before the hire. We place candidates in structured professional environments, evaluate every
              dimension of how they perform, and produce a verified profile that employers can inspect directly. Not claims. Evidence.
            </p>
          </div>
          <div className="rg-2-0" style={{ border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, overflow: 'hidden' }} data-r data-d="2">
            {stats.map(([n, l, note]) => (
              <div key={n} style={{ padding: '24px 20px', borderRight: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 22, fontWeight: 700, color: '#fff', marginBottom: 4 }}>{n}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>{l}</div>
                <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.15)', fontStyle: 'italic', fontFamily: "'JetBrains Mono',monospace" }}>{note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: '#06060e', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="inner">
          <div className="eyebrow" data-r>What We Stand For</div>
          <h2 className="h-lg" style={{ marginBottom: 36 }} data-r data-d="1">
            <span style={{ color: '#fff' }}>Four principles. </span>
            <span className="grad">Non-negotiable.</span>
          </h2>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            {principles.map(([n, ic, title, desc], i) => (
              <div key={n} data-r data-d={i + 1} className="rg-2-32" style={{ padding: '28px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: 'rgba(139,92,246,0.4)', paddingTop: 4 }}>{n}</div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <span style={{ fontSize: 20 }}>{ic}</span>
                    <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 15, fontWeight: 600, color: 'rgba(255,255,255,0.8)' }}>{title}</span>
                  </div>
                  <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', lineHeight: 1.8, maxWidth: 620 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'linear-gradient(180deg,#07070f,#0a0a18)', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="inner">
          <div className="eyebrow" data-r>The Team</div>
          <h2 className="h-lg" style={{ marginBottom: 36 }} data-r data-d="1">
            <span style={{ color: '#fff' }}>Seven people. </span>
            <span className="grad">One mission.</span>
          </h2>
          <div className="rg-4-0" style={{ border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, overflow: 'hidden' }}>
            {team.map(([init, name, role, bio, col], i) => (
              <div
                key={name}
                data-r
                data-d={Math.floor(i / 4) + 1}
                className="hover-card"
                style={{
                  padding: 20,
                  borderRight: rightBorder.has(i) ? '1px solid rgba(255,255,255,0.05)' : undefined,
                  borderBottom: i < 4 ? '1px solid rgba(255,255,255,0.05)' : undefined,
                  background: 'rgba(255,255,255,0.01)',
                  ['--hc-border' as any]: 'rgba(255,255,255,0.05)',
                }}
              >
                <div style={{ width: 40, height: 40, background: `linear-gradient(135deg,${col},${col}99)`, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#fff', marginBottom: 12 }}>
                  {init}
                </div>
                <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.8)', marginBottom: 2 }}>{name}</div>
                <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.2)', letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: 8 }}>{role}</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.25)', lineHeight: 1.6 }}>{bio}</div>
              </div>
            ))}
            <div style={{ padding: 20, background: '#04040a', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 16, fontWeight: 700, color: '#fff', marginBottom: 4 }}>Phexara Ltd</div>
                <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.2)', letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: 10 }}>Derby, UK</div>
                <a href="https://phexara.co.uk" target="_blank" rel="noopener noreferrer" style={{ fontSize: 10, color: 'rgba(139,92,246,0.6)', borderBottom: '1px solid rgba(139,92,246,0.2)', paddingBottom: 1 }}>
                  phexara.co.uk ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 5%', background: 'linear-gradient(135deg,#07070f,#0d0820)', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="inner">
          <h2 className="h-lg" style={{ marginBottom: 16 }} data-r>
            <span style={{ color: '#fff' }}>Join us on </span>
            <span className="grad">the journey.</span>
          </h2>
          <p className="body" style={{ maxWidth: 400, margin: '0 auto 32px' }} data-r data-d="1">
            Vet2Mploy is live. Applications open. The first verified hires are coming.
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }} data-r data-d="2">
            <Link href="/register" className="btn btn-primary">Apply now →</Link>
            <Link href="/contact" className="btn btn-ghost">Get in touch</Link>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}