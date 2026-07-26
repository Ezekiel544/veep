import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata: Metadata = { title: 'For Employers — Vet2Mploy' };

const features = [
  ['🔍', 'Read actual submitted work', 'Download and read the actual documents candidates submitted. The vulnerability assessment they wrote, word for word. Not a summary.', '#818cf8'],
  ['📊', 'Full competency breakdown', 'Scores across four professional dimensions. See where a candidate excels and where they are developing. No guesswork.', '#c084fc'],
  ['🔏', 'SHA-256 verified evidence', 'Every submission is fingerprinted at the moment of upload. It cannot be altered. What you read is exactly what they produced.', '#f472b6'],
  ['👥', 'Manager feedback included', "Read what the candidate's line manager said about their communication, judgement, and professional behaviour throughout.", '#34d399'],
  ['⚡', 'Pre-vetted and pre-assessed', 'Every candidate has been manually verified by our team before they start. You skip the CV screening stage entirely.', '#818cf8'],
  ['🎯', 'Real workplace evidence', 'Scored on how they actually performed — under real professional pressure, with colleagues, with deadlines, when things went wrong.', '#c084fc'],
];

const plans: [string, string, string, string, boolean, string, string][] = [
  ['Readiness Report', '£299', 'per candidate', 'Submit any candidate. We run them through the relevant simulation and return a full professional readiness report within 5 working days. No subscription.', false, 'Get a report', '/contact'],
  ['Employer Subscription', '£399', 'per month', 'Full access to the Vet2Mploy verified candidate pool. Search by role, skill score, and region. View all profiles. Contact directly. Unlimited.', true, 'Start subscription', '/login'],
  ['Enterprise API', '£1,500+', 'per month', 'Integrate Vet2Mploy assessment into your hiring pipeline via API. Receive structured data per candidate. Volume pricing available.', false, 'Contact us', '/contact'],
];

export default function ForEmployersPage() {
  return (
    <>
      <Nav />
      <section style={{ minHeight: '65vh', background: 'linear-gradient(160deg,#07070f,#120818)', display: 'flex', alignItems: 'flex-end', padding: 'calc(var(--nav) + 60px) 5% 64px', position: 'relative', overflow: 'hidden' }}>
        <div className="orb" style={{ width: 500, height: 400, background: 'radial-gradient(circle,rgba(236,72,153,0.12),transparent 70%)', top: -60, right: '5%' }} />
        <div className="inner rg-2-48" style={{ position: 'relative' }}>
          <div>
            <div className="eyebrow" data-r>For Employers</div>
            <h1 className="h-xl" style={{ color: '#fff', marginBottom: 8 }} data-r data-d="1">Stop reading CVs.</h1>
            <h1 className="h-xl grad" style={{ marginBottom: 20 }} data-r data-d="2">Read evidence.</h1>
            <p className="body" style={{ marginBottom: 28 }} data-r data-d="3">
              Every Vet2Mploy candidate has been manually verified, placed in a professional company environment, worked with a real
              manager, and produced evidence that is cryptographically signed. You see everything before you make an offer.
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }} data-r data-d="4">
              <Link href="/login" className="btn btn-primary">Access employer portal →</Link>
              <Link href="/contact" className="btn btn-ghost">Talk to us first</Link>
            </div>
          </div>

          <div
            data-r
            data-d="3"
            style={{ transform: 'perspective(900px) rotateY(-7deg) rotateX(2deg)', background: 'linear-gradient(145deg,#0f0f22,#13132b)', border: '1px solid rgba(139,92,246,0.2)', borderRadius: 16, overflow: 'hidden', boxShadow: '0 32px 80px rgba(0,0,0,0.6),0 0 40px rgba(139,92,246,0.1)' }}
          >
            <div style={{ padding: '9px 14px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.02)' }}>
              <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 8, color: 'rgba(255,255,255,0.15)' }}>vet2mploy.com/profile/adaeze-okonkwo</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 8, color: '#86efac', fontFamily: "'JetBrains Mono',monospace" }}>
                <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#4ade80' }} />
                VERIFIED
              </span>
            </div>
            <div style={{ padding: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16, paddingBottom: 14, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ width: 44, height: 44, background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: '#fff', flexShrink: 0 }}>AO</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>Adaeze Okonkwo</div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)' }}>Cybersecurity Analyst · UK</div>
                  <div style={{ marginTop: 4, fontSize: 8, color: '#86efac', background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)', display: 'inline-block', padding: '2px 7px', borderRadius: 3 }}>
                    ✓ VET2MPLOY VERIFIED
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="grad" style={{ fontSize: 28, fontWeight: 700, lineHeight: 1 }}>84</div>
                  <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.2)' }}>TRUST SCORE</div>
                </div>
              </div>
              {[
                ['VA Assessment', 82, '#818cf8'],
                ['Incident Investigation', 87, '#c084fc'],
                ['Policy Review', 79, '#f472b6'],
                ['Communication', 91, '#34d399'],
              ].map(([l, s, c]) => (
                <div key={l} style={{ marginBottom: 9 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, marginBottom: 3 }}>
                    <span style={{ color: 'rgba(255,255,255,0.3)' }}>{l}</span>
                    <span style={{ color: c as string, fontFamily: "'JetBrains Mono',monospace", fontWeight: 600 }}>{s}/100</span>
                  </div>
                  <div className="score-track">
                    <div style={{ height: 3, borderRadius: 2, width: `${s}%`, background: `linear-gradient(90deg,${c},${c}55)` }} />
                  </div>
                </div>
              ))}
              <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 8, padding: '10px 12px', marginTop: 12 }}>
                <div style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.5)', marginBottom: 6 }}>🔏 Submitted Evidence</div>
                {['VA_Report_FinShield_v2.3.docx — 1,247 words', 'Incident_Investigation_Report.pdf — 892 words', 'Risk_Register_Update.xlsx'].map((doc) => (
                  <div key={doc} style={{ fontSize: 9, color: 'rgba(255,255,255,0.2)', padding: '3px 0', borderBottom: '1px solid rgba(255,255,255,0.04)', display: 'flex', justifyContent: 'space-between' }}>
                    <span>{doc}</span>
                    <span style={{ color: '#818cf8' }}>↗</span>
                  </div>
                ))}
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 8, color: 'rgba(255,255,255,0.1)', marginTop: 5 }}>
                  SHA256: a3b4c9d2e1f0... · Verified · Download enabled
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: '#06060e', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="inner">
          <div className="eyebrow" data-r>What You Get</div>
          <h2 className="h-lg" style={{ marginBottom: 36 }} data-r data-d="1">
            <span style={{ color: '#fff' }}>Evidence you can </span>
            <span className="grad">actually trust.</span>
          </h2>
          <div className="rg-3">
            {features.map(([ic, t, d, col], i) => (
              <div key={t} className="glass hover-card" data-r data-d={Math.floor(i / 3) + 1} style={{ padding: 22, ['--hc-border' as any]: `${col}33` }}>
                <div style={{ fontSize: 22, marginBottom: 12 }}>{ic}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.8)', marginBottom: 8, fontFamily: "'Space Grotesk',sans-serif" }}>{t}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.28)', lineHeight: 1.75 }}>{d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'linear-gradient(180deg,#07070f,#0a0a18)', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="inner">
          <div className="eyebrow" data-r>Simple Pricing</div>
          <h2 className="h-lg" style={{ marginBottom: 36 }} data-r data-d="1">
            <span style={{ color: '#fff' }}>Start with one report. </span>
            <span className="grad">Scale when ready.</span>
          </h2>
          <div className="rg-3-14">
            {plans.map(([name, price, unit, desc, feat, cta, href], i) => (
              <div
                key={name}
                data-r
                data-d={i + 1}
                style={{
                  border: feat ? '1px solid rgba(139,92,246,0.35)' : '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 14,
                  padding: 24,
                  background: feat ? 'linear-gradient(145deg,rgba(99,102,241,0.07),rgba(139,92,246,0.03))' : 'rgba(255,255,255,0.02)',
                  position: 'relative',
                  boxShadow: feat ? '0 0 40px rgba(139,92,246,0.08)' : undefined,
                }}
              >
                {feat && (
                  <div style={{ position: 'absolute', top: -1, left: '50%', transform: 'translateX(-50%)', background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', color: '#fff', fontSize: 9, fontWeight: 600, padding: '4px 14px', borderRadius: 99, letterSpacing: '.08em', whiteSpace: 'nowrap' }}>
                    MOST POPULAR
                  </div>
                )}
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', marginBottom: 10, fontWeight: 500 }}>{name}</div>
                <div style={{ fontSize: 32, fontWeight: 700, color: '#fff', lineHeight: 1, marginBottom: 4, fontFamily: "'Space Grotesk',sans-serif", letterSpacing: '-.02em' }}>{price}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.2)', marginBottom: 14 }}>{unit}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.28)', lineHeight: 1.75, marginBottom: 22 }}>{desc}</div>
                <Link href={href} className={`btn ${feat ? 'btn-primary' : 'btn-ghost'}`} style={{ width: '100%', justifyContent: 'center', fontSize: 11 }}>
                  {cta} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 5%', background: 'linear-gradient(135deg,#07070f,#0d0820)', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="inner">
          <h2 className="h-lg" style={{ marginBottom: 16 }} data-r>
            <span className="grad">Ready to hire differently?</span>
          </h2>
          <p className="body" style={{ maxWidth: 420, margin: '0 auto 32px' }} data-r data-d="1">
            Start with a single Readiness Report. No subscription required. See the difference before you commit.
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }} data-r data-d="2">
            <Link href="/login" className="btn btn-primary">Employer portal →</Link>
            <Link href="/contact" className="btn btn-ghost">Talk to our team</Link>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}