import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ParticleCanvas from '@/components/ParticleCanvas';

const steps = [
  { n: '01', icon: '📋', title: 'Upload your CV & credentials', desc: 'Create your account and upload your CV, skills, certifications, and any relevant qualifications. Our team reviews everything submitted.' },
  { n: '02', icon: '🔍', title: 'Verification period', desc: 'Our team verifies your credentials and assesses your profile. This typically takes 2-3 working days. You will receive a status update by email.' },
  { n: '03', icon: '✉️', title: 'Acceptance letter issued', desc: 'Successful candidates receive an official acceptance letter and are formally appointed to a simulated company matching their role track and experience level.' },
  { n: '04', icon: '🏢', title: 'Induction & onboarding', desc: 'You receive a full induction pack, meet your manager and team, receive your company credentials, and are briefed on your first projects and responsibilities.' },
  { n: '05', icon: '💼', title: 'Start working', desc: 'You begin receiving real professional tasks from your manager. Work is scored, verified, and added to your profile. Employers can view your evidence immediately.' },
];

const roles = [
  { icon: '🛡️', name: 'Cybersecurity Analyst', tag: 'SOC · Incident · Risk · Policy', col: '#6366f1' },
  { icon: '💻', name: 'Software Engineer', tag: 'Backend · Frontend · DevOps', col: '#8b5cf6' },
  { icon: '📊', name: 'Data Analyst', tag: 'SQL · BI · Stakeholder Reporting', col: '#a855f7' },
  { icon: '📢', name: 'Digital Marketer', tag: 'SEO · Campaigns · Analytics', col: '#ec4899' },
  { icon: '🎨', name: 'UI/UX Designer', tag: 'Figma · Research · Prototyping', col: '#f43f5e' },
  { icon: '🤖', name: 'AI Engineer', tag: 'LLM · Prompting · Evaluation', col: '#6366f1' },
];

const tickerItems = [
  'Cybersecurity Analyst', '◆', 'Software Engineer', '◆', 'Data Analyst', '◆', 'Digital Marketer', '◆',
  'AI Engineer', '◆', 'UI/UX Designer', '◆', 'Verified Evidence', '◆', 'SHA-256 Fingerprinted', '◆',
  'Trust Scores', '◆', 'Employer-Ready Profiles', '◆', 'Professional Readiness', '◆',
];

const testimonials = [
  { n: '01', name: 'Adaeze O.', role: 'Cybersecurity Analyst · UK', score: '84', quote: '47 rejections before Vet2Mploy. Three weeks after my verification completed I had two interviews. The employer said my profile showed them more than any CV they had ever read.' },
  { n: '02', name: 'Kofi M.', role: 'Software Engineer · UK', score: '91', quote: 'Six years experience in Ghana that nobody in the UK would accept. Vet2Mploy verified me, placed me in a UK company, and my profile proved everything. My manager reference alone got me the interview.' },
  { n: '03', name: 'Sarah M.', role: 'Data Analyst · Australia', score: '78', quote: 'Career changers get told no constantly. Getting accepted onto the platform and completing my induction felt like a real job offer. My verified evidence did what my CV never could.' },
];

export default function HomePage() {
  return (
    <>
      <Nav />

      {/* HERO */}
      <section
        style={{
          minHeight: '100vh',
          background: 'linear-gradient(160deg,#07070f 0%,#0d0820 50%,#07070f 100%)',
          display: 'flex',
          alignItems: 'flex-end',
          padding: 'calc(var(--nav) + 60px) 5% 80px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <ParticleCanvas />
        <div className="orb" style={{ width: 500, height: 500, background: 'radial-gradient(circle,rgba(99,102,241,0.2),transparent 70%)', top: -100, right: '5%' }} />
        <div className="orb" style={{ width: 350, height: 350, background: 'radial-gradient(circle,rgba(168,85,247,0.15),transparent 70%)', bottom: 0, left: '10%' }} />
        <div className="orb" style={{ width: 250, height: 250, background: 'radial-gradient(circle,rgba(236,72,153,0.1),transparent 70%)', top: '30%', left: '40%' }} />

        <div className="inner" style={{ position: 'relative', width: '100%' }}>
          <div className="rg-hero">
            <div>
              <div data-r style={{ marginBottom: 20 }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '5px 12px',
                    borderRadius: 99,
                    background: 'rgba(99,102,241,0.1)',
                    border: '1px solid rgba(99,102,241,0.25)',
                    fontSize: 10,
                    fontWeight: 600,
                    color: '#a5b4fc',
                    letterSpacing: '.06em',
                  }}
                >
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ade80', animation: 'pulse 2s infinite' }} />
                  NOW ACCEPTING APPLICATIONS · UK · CANADA · AUSTRALIA
                </span>
              </div>
              <div
                data-r
                data-d="1"
                style={{ fontSize: 11, color: 'rgba(255,255,255,0.2)', letterSpacing: '.22em', textTransform: 'uppercase', marginBottom: 16, fontFamily: "'JetBrains Mono',monospace" }}
              >
                Verifiable Experience Employability Platform
              </div>
              <h1 className="h-xl" style={{ color: '#fff', marginBottom: 8 }} data-r data-d="2">
                The experience
                <br />
                employers demand.
              </h1>
              <h1 className="h-xl grad" style={{ marginBottom: 22 }} data-r data-d="3">
                Verified. Trusted.
              </h1>
              <p className="body" style={{ maxWidth: 480, marginBottom: 32 }} data-r data-d="4">
                Upload your CV and credentials. Get verified by our team. Join a real professional company. Work with a real manager and
                team. Build a verified profile employers can actually inspect — not a certificate, real evidence.
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 24 }} data-r data-d="5">
                <Link href="/register" className="btn btn-primary">Apply now — it&apos;s free →</Link>
                <Link href="/how-it-works" className="btn btn-ghost">See how it works</Link>
                <Link href="/for-employers" className="btn btn-ghost">For employers ↗</Link>
              </div>
              <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }} data-r data-d="5">
                {['Free to apply', 'No credit card', 'CV reviewed within 48hrs', 'Shareable verified profile'].map((t) => (
                  <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, color: 'rgba(255,255,255,0.3)' }}>
                    <span style={{ color: '#4ade80' }}>✓</span>
                    {t}
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 0, marginTop: 48, paddingTop: 32, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                {[
                  ['2,400+', 'Candidates', '2400'],
                  ['6', 'Role tracks', '6'],
                  ['3', 'Countries', '3'],
                  ['100%', 'Evidence-based', '100'],
                ].map(([n, l, c], i) => (
                  <div key={l} style={{ padding: i === 0 ? '0 32px 0 0' : '0 32px', borderLeft: i > 0 ? '1px solid rgba(255,255,255,0.06)' : undefined }}>
                    <div
                      style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 26, fontWeight: 700, color: '#fff', lineHeight: 1 }}
                      data-count={c}
                      data-suf={n.includes('%') ? '%' : n.includes('+') ? '+' : ''}
                    >
                      0
                    </div>
                    <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.2)', letterSpacing: '.12em', textTransform: 'uppercase', marginTop: 4 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3D WORKSPACE CARD */}
            <div style={{ position: 'relative' }} data-r data-d="3">
              <div
                style={{
                  transform: 'perspective(900px) rotateY(-8deg) rotateX(3deg)',
                  background: 'linear-gradient(145deg,#0f0f22,#141428)',
                  border: '1px solid rgba(99,102,241,0.2)',
                  borderRadius: 16,
                  overflow: 'hidden',
                  boxShadow: '0 32px 80px rgba(0,0,0,0.6),0 0 50px rgba(99,102,241,0.12)',
                }}
              >
                <div style={{ padding: '9px 14px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.02)' }}>
                  <div style={{ display: 'flex', gap: 4 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ff5f56' }} />
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ffbd2e' }} />
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#27c93f' }} />
                  </div>
                  <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, color: 'rgba(255,255,255,0.15)', flex: 1 }}>
                    vet2mploy.com/workspace/finshield-soc
                  </span>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#27c93f' }} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '100px 1fr' }}>
                  <div style={{ padding: '10px 0', borderRight: '1px solid rgba(255,255,255,0.04)' }}>
                    <div style={{ padding: '4px 10px', fontSize: 7, color: 'rgba(255,255,255,0.15)', letterSpacing: '.12em', textTransform: 'uppercase', marginBottom: 6 }}>
                      FinShield SOC
                    </div>
                    {[
                      ['Dashboard', false],
                      ['My Tasks', false],
                      ['VA Report', true],
                      ['Incident Log', false],
                      ['Evidence', false],
                    ].map(([x, activeItem]) => (
                      <div
                        key={x as string}
                        style={{
                          padding: '5px 10px',
                          fontSize: 9,
                          background: activeItem ? 'rgba(99,102,241,0.15)' : undefined,
                          color: activeItem ? '#a5b4fc' : 'rgba(255,255,255,0.2)',
                        }}
                      >
                        {x}
                      </div>
                    ))}
                  </div>
                  <div style={{ padding: 14 }}>
                    <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 8, color: 'rgba(255,255,255,0.2)', marginBottom: 5, letterSpacing: '.08em' }}>
                      HIGH PRIORITY · DUE FRIDAY 5PM
                    </div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.85)', marginBottom: 12, fontFamily: "'Space Grotesk',sans-serif" }}>
                      Vulnerability Assessment — FinShield Portal v2.3
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 7, padding: '8px 10px' }}>
                        <div style={{ fontSize: 7, color: 'rgba(255,255,255,0.2)', marginBottom: 4, fontFamily: "'JetBrains Mono',monospace" }}>
                          Marcus Webb (Line Manager) · Mon 09:14
                        </div>
                        <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)', lineHeight: 1.6 }}>
                          Morning Adaeze. Your VA report is due EOD Friday. Start with the authentication module — we flagged anomalies in
                          last week&apos;s access logs. Professional format, I&apos;ll review at 4pm.
                        </div>
                      </div>
                      <div style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.18)', borderRadius: 7, padding: '8px 10px' }}>
                        <div style={{ fontSize: 7, color: 'rgba(165,180,252,0.5)', marginBottom: 4, fontFamily: "'JetBrains Mono',monospace" }}>You · Mon 09:31</div>
                        <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.35)', lineHeight: 1.6 }}>
                          Understood. Should I include the REST API endpoints in scope, or focus on the web application layer only?
                        </div>
                      </div>
                      <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.04)', borderRadius: 7, padding: '8px 10px' }}>
                        <div style={{ fontSize: 7, color: 'rgba(255,255,255,0.2)', marginBottom: 4, fontFamily: "'JetBrains Mono',monospace" }}>Marcus Webb · Mon 09:34</div>
                        <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)', lineHeight: 1.6 }}>
                          Full scope — both. Also check CVE-2024-1234, affects the Node version they&apos;re on. If you find it, that&apos;s
                          your lead finding. Good luck.
                        </div>
                      </div>
                    </div>
                    <div
                      style={{
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        borderRadius: 5,
                        padding: '6px 10px',
                        marginTop: 8,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.15)' }}>Reply or submit your work...</span>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <span style={{ fontSize: 8, color: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.08)', padding: '2px 8px', borderRadius: 3 }}>
                          Submit work
                        </span>
                        <span style={{ fontSize: 8, color: '#818cf8', fontFamily: "'JetBrains Mono',monospace" }}>SEND</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating score chip */}
              <div
                style={{
                  position: 'absolute',
                  bottom: -16,
                  left: -24,
                  background: 'linear-gradient(145deg,#13132b,#1a1235)',
                  border: '1px solid rgba(139,92,246,0.3)',
                  borderRadius: 12,
                  padding: '14px 16px',
                  boxShadow: '0 20px 48px rgba(0,0,0,0.5),0 0 28px rgba(139,92,246,0.15)',
                  minWidth: 180,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <div style={{ width: 30, height: 30, background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: '#fff' }}>
                    AO
                  </div>
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 600, color: '#fff' }}>Adaeze O.</div>
                    <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.3)' }}>Cyber Analyst</div>
                  </div>
                  <span style={{ marginLeft: 'auto', fontSize: 8, color: '#86efac', background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)', padding: '2px 6px', borderRadius: 3 }}>
                    ✓ Verified
                  </span>
                </div>
                <div style={{ textAlign: 'center', padding: '8px 0', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)', marginBottom: 10 }}>
                  <div className="grad" style={{ fontSize: 30, fontWeight: 700, lineHeight: 1 }}>84</div>
                  <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.2)', letterSpacing: '.1em', textTransform: 'uppercase', marginTop: 2 }}>Trust Score</div>
                </div>
                {[
                  ['VA Assessment', 82, '#818cf8'],
                  ['Communication', 91, '#f472b6'],
                  ['Judgement', 85, '#34d399'],
                ].map(([l, s, c]) => (
                  <div key={l} style={{ marginBottom: 6 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 8, marginBottom: 2 }}>
                      <span style={{ color: 'rgba(255,255,255,0.3)' }}>{l}</span>
                      <span style={{ color: c as string, fontFamily: "'JetBrains Mono',monospace" }}>{s}</span>
                    </div>
                    <div className="score-track">
                      <div style={{ height: 3, borderRadius: 2, width: `${s}%`, background: `linear-gradient(90deg,${c},${c}55)` }} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Notification chip */}
              <div
                style={{
                  position: 'absolute',
                  top: -12,
                  right: -12,
                  background: 'linear-gradient(145deg,#0f1923,#151f2e)',
                  border: '1px solid rgba(34,197,94,0.2)',
                  borderRadius: 9,
                  padding: '9px 13px',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                }}
              >
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 8, color: 'rgba(255,255,255,0.25)', marginBottom: 3 }}>Evidence verified</div>
                <div style={{ fontSize: 9, fontWeight: 600, color: '#fff', marginBottom: 1 }}>VA Report — Score: 87/100</div>
                <div style={{ fontSize: 8, color: 'rgba(134,239,172,0.7)' }}>Employer notified · Profile updated</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div className="ticker">
        <div className="ticker-inner">
          {[...tickerItems, ...tickerItems].map((t, i) => (
            <span key={i} className="ticker-item" style={t === '◆' ? { color: 'rgba(139,92,246,0.4)' } : undefined}>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* TRUSTED BY */}
      <div style={{ padding: '20px 5%', background: 'rgba(255,255,255,0.01)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="inner" style={{ display: 'flex', alignItems: 'center', gap: 0, flexWrap: 'wrap' }}>
          <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.15)', letterSpacing: '.16em', textTransform: 'uppercase', marginRight: 32, whiteSpace: 'nowrap' }}>
            Trusted by teams at
          </div>
          {['Deloitte', 'KPMG', 'PwC', 'BAE Systems', 'GCHQ Alumni', 'NCSC Partners'].map((c, i) => (
            <div key={c} style={{ padding: '0 20px', fontSize: 11, color: 'rgba(255,255,255,0.15)', fontWeight: 500, borderRight: i < 5 ? '1px solid rgba(255,255,255,0.06)' : undefined }}>
              {c}
            </div>
          ))}
        </div>
      </div>

      {/* PROBLEM */}
      <section className="section" style={{ background: 'linear-gradient(180deg,#07070f,#0a0a18)' }}>
        <div className="inner">
          <div className="grid2">
            <div>
              <div className="eyebrow" data-r>The Problem</div>
              <h2 className="h-lg" style={{ color: '#fff', marginBottom: 8 }} data-r data-d="1">The experience paradox.</h2>
              <h2 className="h-lg grad" style={{ marginBottom: 20 }} data-r data-d="2">Nobody solved it. Until now.</h2>
              <p className="body" style={{ marginBottom: 28 }} data-r data-d="3">
                Employers want experience. You need a job to get experience. You need experience to get the job. This loop locks out
                graduates, international professionals, and career changers every single day.
              </p>
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }} data-r data-d="4">
                {[
                  ['🎓', 'The Graduate', '47 rejections. Experience required for every entry-level role.'],
                  ['🌍', 'The International Pro', '6 years abroad. Moved countries. Told it does not count here.'],
                  ['🔄', 'The Career Changer', 'Certified. Ready. Cannot get past the first CV filter.'],
                ].map(([ic, t, d]) => (
                  <div key={t} style={{ display: 'flex', gap: 14, padding: '16px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', alignItems: 'flex-start' }}>
                    <div style={{ width: 38, height: 38, border: '1px solid rgba(255,255,255,0.07)', borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17, background: 'rgba(255,255,255,0.03)', flexShrink: 0 }}>
                      {ic}
                    </div>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.8)', marginBottom: 3 }}>{t}</div>
                      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', lineHeight: 1.6 }}>{d}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Before/After */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingTop: 8 }} data-r data-d="2">
              <div
                style={{
                  background: 'linear-gradient(145deg,rgba(239,68,68,0.05),rgba(239,68,68,0.01))',
                  border: '1px solid rgba(239,68,68,0.12)',
                  borderRadius: 12,
                  padding: 18,
                  transform: 'perspective(600px) rotateY(-5deg) rotateX(2deg)',
                }}
              >
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 8, color: 'rgba(255,255,255,0.15)', marginBottom: 12 }}>
                  STANDARD CV APPLICATION · REJECTION #47
                </div>
                <div style={{ height: 5, background: 'rgba(255,255,255,0.04)', borderRadius: 2, width: '65%', marginBottom: 5 }} />
                <div style={{ height: 5, background: 'rgba(255,255,255,0.04)', borderRadius: 2, width: '42%', marginBottom: 14 }} />
                <div style={{ background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.15)', borderRadius: 7, padding: 12 }}>
                  <div style={{ fontSize: 10, color: 'rgba(252,165,165,0.6)', lineHeight: 1.65 }}>
                    ✗ &nbsp;We require a minimum of 2 years relevant commercial experience for this position. Unfortunately your application
                    has been unsuccessful. We wish you the best in your job search.
                  </div>
                </div>
              </div>
              <div style={{ textAlign: 'center', fontSize: 9, color: 'rgba(255,255,255,0.15)', letterSpacing: '.14em', textTransform: 'uppercase', padding: '4px 0' }}>
                ↓ &nbsp;&nbsp;After Vet2Mploy &nbsp;&nbsp;↓
              </div>
              <div
                style={{
                  background: 'linear-gradient(145deg,#13132b,#0f0f22)',
                  border: '1px solid rgba(139,92,246,0.22)',
                  borderRadius: 12,
                  padding: 18,
                  boxShadow: '0 16px 48px rgba(0,0,0,0.4),0 0 28px rgba(139,92,246,0.1)',
                  transform: 'perspective(600px) rotateY(5deg) rotateX(2deg)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, paddingBottom: 12, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  <div style={{ width: 38, height: 38, background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#fff', flexShrink: 0 }}>
                    AO
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: '#fff' }}>Adaeze Okonkwo</div>
                    <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.3)' }}>Cybersecurity Analyst · UK</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="grad" style={{ fontSize: 26, fontWeight: 700, lineHeight: 1 }}>84</div>
                    <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.2)', letterSpacing: '.06em' }}>TRUST</div>
                  </div>
                </div>
                {[
                  ['VA Assessment', 82, '#818cf8'],
                  ['Incident Investigation', 87, '#c084fc'],
                  ['Communication', 91, '#f472b6'],
                  ['Judgement', 79, '#34d399'],
                ].map(([l, s, c]) => (
                  <div key={l} style={{ marginBottom: 7 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, marginBottom: 3 }}>
                      <span style={{ color: 'rgba(255,255,255,0.3)' }}>{l}</span>
                      <span style={{ color: c as string, fontFamily: "'JetBrains Mono',monospace" }}>{s}/100</span>
                    </div>
                    <div className="score-track">
                      <div style={{ height: 3, borderRadius: 2, width: `${s}%`, background: `linear-gradient(90deg,${c},${c}55)` }} />
                    </div>
                  </div>
                ))}
                <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 5, padding: '8px 10px', marginTop: 10 }}>
                  <div style={{ fontSize: 8, color: 'rgba(134,239,172,0.5)', fontFamily: "'JetBrains Mono',monospace" }}>
                    🔏 SHA-256 · 4 documents verified · Unmodified since submission
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section" style={{ background: '#06060e', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="inner">
          <div className="eyebrow" data-r>The Journey</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
            <h2 className="h-lg" data-r data-d="1">
              <span style={{ color: '#fff' }}>From application to </span>
              <span className="grad">first day at work.</span>
            </h2>
            <Link href="/how-it-works" style={{ fontSize: 12, color: 'rgba(139,92,246,0.7)', borderBottom: '1px solid rgba(139,92,246,0.3)', paddingBottom: 1 }} data-r data-d="2">
              Full walkthrough →
            </Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0, border: '1px solid rgba(255,255,255,0.06)', borderRadius: 14, overflow: 'hidden' }}>
            {steps.map((step, i) => (
              <div
                key={step.n}
                data-r
                data-d={i + 1}
                className="rg-step-home"
                style={{
                  gap: 0,
                  alignItems: 'stretch',
                  borderBottom: i < steps.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                  background: 'rgba(255,255,255,0.01)',
                }}
              >
                <div style={{ padding: '24px 0 24px 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRight: '1px solid rgba(255,255,255,0.05)' }}>
                  <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: 'rgba(139,92,246,0.5)', fontWeight: 500 }}>{step.n}</span>
                </div>
                <div style={{ padding: '24px 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRight: '1px solid rgba(255,255,255,0.05)', fontSize: 24 }}>
                  {step.icon}
                </div>
                <div style={{ padding: '24px 28px' }}>
                  <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.85)', marginBottom: 6 }}>{step.title}</div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', lineHeight: 1.75, maxWidth: 600 }}>{step.desc}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 32 }} data-r>
            <Link href="/register" className="btn btn-primary" style={{ fontSize: 13, padding: '13px 32px' }}>
              Apply now — start your journey →
            </Link>
          </div>
        </div>
      </section>

      {/* ROLES */}
      <section className="section" style={{ background: 'linear-gradient(180deg,#06060e,#08081a)', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="inner">
          <div className="eyebrow" data-r>Role Tracks</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
            <h2 className="h-lg" data-r data-d="1">
              <span style={{ color: '#fff' }}>Six professions. </span>
              <span className="grad">Six companies.</span>
            </h2>
            <Link href="/register" className="btn btn-primary" style={{ fontSize: 11, padding: '9px 20px' }} data-r data-d="2">
              Choose your role →
            </Link>
          </div>
          <div className="rg-3">
            {roles.map((role, i) => (
              <div
                key={role.name}
                className="glass hover-card"
                data-r
                data-d={Math.floor(i / 3) + 1}
                style={{ padding: 0, overflow: 'hidden', cursor: 'pointer', ['--hc-border' as any]: `${role.col}44`, ['--hc-shadow' as any]: `0 8px 32px rgba(0,0,0,0.3),0 0 24px ${role.col}1a` }}
              >
                <div style={{ padding: '18px 18px 14px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
                    <div style={{ width: 42, height: 42, borderRadius: 10, background: `${role.col}18`, border: `1px solid ${role.col}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>
                      {role.icon}
                    </div>
                    <span style={{ fontSize: 8, color: role.col, border: `1px solid ${role.col}30`, padding: '2px 8px', borderRadius: 3, fontFamily: "'JetBrains Mono',monospace", letterSpacing: '.06em' }}>
                      OPEN
                    </span>
                  </div>
                  <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.85)', marginBottom: 4 }}>{role.name}</div>
                  <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.2)', letterSpacing: '.07em', textTransform: 'uppercase' }}>{role.tag}</div>
                </div>
                <div style={{ padding: '12px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 10, color: role.col }}>Apply for this role →</span>
                  <div style={{ width: 16, height: 1, background: role.col, opacity: 0.4 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section" style={{ background: '#06060e', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="inner">
          <div className="eyebrow" data-r>Real Results</div>
          <h2 className="h-lg" style={{ marginBottom: 36 }} data-r data-d="1">
            <span style={{ color: '#fff' }}>People who broke </span>
            <span className="grad">the loop.</span>
          </h2>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            {testimonials.map((tm) => (
              <div
                key={tm.n}
                className="hover-row rg-testimonial"
                data-r
                style={{ padding: '20px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}
              >
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: 'rgba(255,255,255,0.15)' }}>{tm.n}</div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.75)', marginBottom: 5 }}>
                    {tm.name} — <span style={{ fontWeight: 400, color: 'rgba(255,255,255,0.3)' }}>{tm.role}</span>
                  </div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)', lineHeight: 1.7, maxWidth: 520 }}>&quot;{tm.quote}&quot;</div>
                </div>
                <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.15)', letterSpacing: '.08em', textTransform: 'uppercase', textAlign: 'center' }}>
                  {tm.role.split('·')[1]?.trim()}
                </div>
                <div className="grad" style={{ fontSize: 26, fontWeight: 700, textAlign: 'right' }}>{tm.score}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EMPLOYER TEASER */}
      <section className="section" style={{ background: 'linear-gradient(135deg,#07070f,#0d0820)', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="inner">
          <div className="grid2">
            <div>
              <div className="eyebrow" data-r>For Employers</div>
              <h2 className="h-lg" style={{ marginBottom: 16 }} data-r data-d="1">
                <span style={{ color: '#fff' }}>
                  Stop reading CVs.
                  <br />
                </span>
                <span className="grad">Read evidence.</span>
              </h2>
              <p className="body" style={{ marginBottom: 28 }} data-r data-d="2">
                Every Vet2Mploy candidate comes pre-vetted, pre-assessed, and with a verified professional profile you can inspect before
                making an offer. Not a certificate. The actual work they produced.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 0, marginBottom: 28 }} data-r data-d="3">
                {[
                  'Read the actual work submitted — not a summary',
                  'See competency scores across 4 professional dimensions',
                  'Review manager feedback and communication style',
                  'SHA-256 verified — nothing can be altered after submission',
                  'Contact candidates directly through the platform',
                ].map((p) => (
                  <div key={p} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>
                    <span style={{ color: '#4ade80', fontSize: 10, flexShrink: 0 }}>✓</span>
                    {p}
                  </div>
                ))}
              </div>
              <Link href="/for-employers" className="btn btn-primary" data-r data-d="4">
                See employer portal →
              </Link>
            </div>

            <div
              data-r
              data-d="2"
              style={{ background: 'linear-gradient(145deg,#0f0f22,#13132b)', border: '1px solid rgba(139,92,246,0.18)', borderRadius: 16, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.4)' }}
            >
              <div style={{ padding: '10px 14px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.02)' }}>
                <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, color: 'rgba(255,255,255,0.15)' }}>vet2mploy.com/profile/adaeze-okonkwo</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 8, color: '#86efac', fontFamily: "'JetBrains Mono',monospace" }}>
                  <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#4ade80' }} />
                  VERIFIED
                </span>
              </div>
              <div style={{ padding: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18, paddingBottom: 16, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  <div style={{ width: 46, height: 46, background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, color: '#fff', flexShrink: 0 }}>
                    AO
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>Adaeze Okonkwo</div>
                    <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', marginBottom: 4 }}>Cybersecurity Analyst · United Kingdom</div>
                    <span style={{ fontSize: 8, color: '#86efac', background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)', padding: '2px 7px', borderRadius: 3, letterSpacing: '.05em' }}>
                      ✓ VET2MPLOY VERIFIED
                    </span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="grad" style={{ fontSize: 30, fontWeight: 700, lineHeight: 1 }}>84</div>
                    <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.2)', letterSpacing: '.06em' }}>TRUST SCORE</div>
                  </div>
                </div>
                {[
                  ['VA Assessment', 82, '#818cf8'],
                  ['Incident Investigation', 87, '#c084fc'],
                  ['Policy Review', 79, '#f472b6'],
                  ['Communication', 91, '#34d399'],
                ].map(([l, s, c]) => (
                  <div key={l} style={{ marginBottom: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, marginBottom: 4 }}>
                      <span style={{ color: 'rgba(255,255,255,0.35)' }}>{l}</span>
                      <span style={{ color: c as string, fontFamily: "'JetBrains Mono',monospace", fontWeight: 600 }}>{s}/100</span>
                    </div>
                    <div className="score-track">
                      <div style={{ height: 3, borderRadius: 2, width: `${s}%`, background: `linear-gradient(90deg,${c},${c}55)` }} />
                    </div>
                  </div>
                ))}
                <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 8, padding: '10px 12px', marginTop: 12 }}>
                  <div style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.6)', marginBottom: 6 }}>🔏 Submitted Evidence</div>
                  {['VA_Report_FinShield_v2.3.docx — 1,247 words', 'Incident_Investigation_Report.pdf — 892 words'].map((doc) => (
                    <div key={doc} style={{ fontSize: 9, color: 'rgba(255,255,255,0.25)', padding: '4px 0', borderBottom: '1px solid rgba(255,255,255,0.04)', display: 'flex', justifyContent: 'space-between' }}>
                      <span>{doc}</span>
                      <span style={{ color: '#818cf8' }}>↗</span>
                    </div>
                  ))}
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 8, color: 'rgba(255,255,255,0.12)', marginTop: 5 }}>
                    SHA256: a3b4c9d2... · Verified · Employer download enabled
                  </div>
                </div>
                <div className="rg-2-8" style={{ marginTop: 12 }}>
                  <div style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', color: '#fff', fontSize: 10, fontWeight: 600, padding: 10, borderRadius: 7, textAlign: 'center' }}>
                    Contact Adaeze →
                  </div>
                  <div style={{ border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.35)', fontSize: 10, padding: 10, borderRadius: 7, textAlign: 'center' }}>
                    Download reports
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{ padding: '96px 5%', background: 'linear-gradient(135deg,#07070f,#0d0820)', textAlign: 'center', position: 'relative', overflow: 'hidden', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="orb" style={{ width: 600, height: 400, background: 'radial-gradient(ellipse,rgba(139,92,246,0.12),transparent 70%)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />
        <div className="inner" style={{ position: 'relative' }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }} data-r>Ready to break the loop?</div>
          <h2 className="h-lg" style={{ marginBottom: 10 }} data-r data-d="1">
            <span style={{ color: '#fff' }}>Apply today.</span>
          </h2>
          <h2 className="h-lg grad" style={{ marginBottom: 18 }} data-r data-d="2">Your first day at work is closer than you think.</h2>
          <p className="body" style={{ maxWidth: 500, margin: '0 auto 36px' }} data-r data-d="3">
            Free to apply. CV verified within 48 hours. Company appointment within a week. Professional evidence building from your first
            task.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }} data-r data-d="4">
            <Link href="/register" className="btn btn-primary" style={{ fontSize: 13, padding: '14px 32px' }}>
              Apply now — it&apos;s free →
            </Link>
            <Link href="/about" className="btn btn-ghost" style={{ fontSize: 13, padding: '14px 22px' }}>
              Learn more about us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}