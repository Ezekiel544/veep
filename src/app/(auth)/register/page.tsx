'use client';

import { useState, useTransition, FormEvent } from 'react';
import Link from 'next/link';
import { checkAccountDetails, completeRegistration } from './actions';

const roles = [
  { id: 'cybersecurity', icon: '🛡️', name: 'Cybersecurity Analyst', tag: 'SOC · Incident · Risk' },
  { id: 'software', icon: '💻', name: 'Software Engineer', tag: 'Backend · Frontend · DevOps' },
  { id: 'data', icon: '📊', name: 'Data Analyst', tag: 'SQL · BI · Reporting' },
  { id: 'marketing', icon: '📢', name: 'Digital Marketer', tag: 'SEO · Campaigns · Analytics' },
  { id: 'design', icon: '🎨', name: 'UI/UX Designer', tag: 'Figma · Research · Prototyping' },
  { id: 'ai', icon: '🤖', name: 'AI Engineer', tag: 'LLM · Prompting · Evaluation' },
];

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  // Carried forward from step 1 into the final submission.
  const [account, setAccount] = useState({ name: '', email: '', password: '' });

  function handleStep1(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    const name = fd.get('name')?.toString() ?? '';
    const email = fd.get('email')?.toString() ?? '';
    const password = fd.get('password')?.toString() ?? '';

    startTransition(async () => {
      const result = await checkAccountDetails(fd);
      if (result.error) {
        setError(result.error);
      } else {
        setAccount({ name, email, password });
        setStep(2);
      }
    });
  }

  function handleFinalSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    fd.set('name', account.name);
    fd.set('email', account.email);
    fd.set('password', account.password);
    fd.set('role', role);

    startTransition(async () => {
      const result = await completeRegistration(fd);
      if (result?.error) setError(result.error);
      // On success completeRegistration() redirects server-side.
    });
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(160deg,#07070f,#0d0820)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 5%', position: 'relative', overflow: 'hidden' }}>
      <div className="orb" style={{ width: 400, height: 400, background: 'radial-gradient(circle,rgba(99,102,241,0.15),transparent 70%)', top: -100, right: -50 }} />
      <div className="orb" style={{ width: 300, height: 300, background: 'radial-gradient(circle,rgba(236,72,153,0.1),transparent 70%)', bottom: -60, left: '5%' }} />

      <div style={{ width: '100%', maxWidth: 900, position: 'relative' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginBottom: 28 }}>
            <div style={{ width: 36, height: 36, borderRadius: 9, background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: '#fff' }}>
              V2
            </div>
            <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 18, fontWeight: 700, color: '#fff' }}>Vet2Mploy</span>
          </Link>
          <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 700, color: '#fff', marginBottom: 8, letterSpacing: '-.02em' }}>
            Apply for a placement
          </h1>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)', lineHeight: 1.7 }}>Upload your credentials. Our team reviews within 48 hours. Free to apply.</p>
        </div>

        {/* Steps indicator */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0, marginBottom: 40 }}>
          {[
            ['01', 'Account'],
            ['02', 'Your role'],
            ['03', 'Credentials'],
          ].map(([n, l], i) => (
            <div key={n} style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 10,
                    fontWeight: 600,
                    fontFamily: "'JetBrains Mono',monospace",
                    border: '1px solid',
                    background: step > i + 1 ? 'linear-gradient(135deg,#6366f1,#8b5cf6)' : undefined,
                    color: step > i + 1 ? '#fff' : step === i + 1 ? '#818cf8' : 'rgba(255,255,255,0.2)',
                    borderColor: step > i + 1 ? 'transparent' : step === i + 1 ? 'rgba(99,102,241,0.5)' : 'rgba(255,255,255,0.1)',
                  }}
                >
                  {step > i + 1 ? '✓' : n}
                </div>
                <span style={{ fontSize: 11, color: step === i + 1 ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.2)' }}>{l}</span>
              </div>
              {i < 2 && <div style={{ width: 40, height: 1, background: 'rgba(255,255,255,0.08)', margin: '0 8px' }} />}
            </div>
          ))}
        </div>

        <div style={{ background: 'linear-gradient(145deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: 40 }}>
          {error && (
            <div style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 8, padding: '12px 16px', fontSize: 12, color: '#fca5a5', marginBottom: 20 }}>
              {error}
            </div>
          )}

          {step === 1 && (
            <form onSubmit={handleStep1}>
              <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 6 }}>Create your account</h2>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', marginBottom: 28, lineHeight: 1.6 }}>
                Start with your basic details. Your credentials are reviewed next.
              </p>
              <div className="rg-2-16" style={{ marginBottom: 16 }}>
                {[
                  ['name', 'Full name', 'text', 'Your full name'],
                  ['email', 'Email address', 'email', 'you@email.com'],
                ].map(([id, label, type, ph]) => (
                  <div key={id}>
                    <label htmlFor={id} style={{ display: 'block', fontSize: 9, letterSpacing: '.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: 8 }}>
                      {label}
                    </label>
                    <input id={id} name={id} type={type} placeholder={ph} required className="field" />
                  </div>
                ))}
              </div>
              <div style={{ marginBottom: 16 }}>
                <label htmlFor="password" style={{ display: 'block', fontSize: 9, letterSpacing: '.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: 8 }}>
                  Password
                </label>
                <input id="password" name="password" type="password" placeholder="Min. 8 characters" required minLength={8} className="field" />
              </div>
              <div style={{ marginBottom: 24 }}>
                <label htmlFor="account-type" style={{ display: 'block', fontSize: 9, letterSpacing: '.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: 8 }}>
                  I am applying as
                </label>
                <select id="account-type" name="accountType" defaultValue="CANDIDATE" className="field">
                  <option value="CANDIDATE">A candidate — I want professional experience</option>
                  <option value="EMPLOYER">An employer — I want to hire verified candidates</option>
                </select>
              </div>
              <button type="submit" disabled={pending} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: 13, padding: 14, opacity: pending ? 0.7 : 1 }}>
                {pending ? 'Checking…' : 'Continue →'}
              </button>
              <p style={{ textAlign: 'center', marginTop: 16, fontSize: 12, color: 'rgba(255,255,255,0.25)' }}>
                Already have an account?{' '}
                <Link href="/login" style={{ color: '#818cf8' }}>
                  Sign in
                </Link>
              </p>
            </form>
          )}

          {step === 2 && (
            <>
              <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 6 }}>Choose your role track</h2>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', marginBottom: 28 }}>
                Select the profession you want to work in. You will be placed in a company built for this role.
              </p>
              <div className="rg-3" style={{ marginBottom: 28 }}>
                {roles.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRole(r.id)}
                    className={role === r.id ? 'role-btn role-btn-active' : 'role-btn'}
                    style={{
                      background: role === r.id ? 'rgba(99,102,241,0.12)' : 'rgba(255,255,255,0.02)',
                      border: role === r.id ? '1px solid rgba(99,102,241,0.4)' : '1px solid rgba(255,255,255,0.07)',
                      borderRadius: 10,
                      padding: 16,
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ fontSize: 24, marginBottom: 8 }}>{r.icon}</div>
                    <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 12, fontWeight: 600, color: role === r.id ? '#a5b4fc' : 'rgba(255,255,255,0.7)', marginBottom: 3 }}>
                      {r.name}
                    </div>
                    <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.2)', letterSpacing: '.06em', textTransform: 'uppercase' }}>{r.tag}</div>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => role && setStep(3)}
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center', fontSize: 13, padding: 14, opacity: role ? 1 : 0.4 }}
              >
                Continue →
              </button>
            </>
          )}

          {step === 3 && (
            <form onSubmit={handleFinalSubmit}>
              <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 6 }}>Upload your credentials</h2>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', marginBottom: 28 }}>
                Our team manually reviews everything you upload. The more detail you provide, the better your placement match.
              </p>

              <div style={{ background: 'rgba(99,102,241,0.05)', border: '1px solid rgba(99,102,241,0.15)', borderRadius: 10, padding: 16, marginBottom: 20 }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: '#a5b4fc', marginBottom: 4 }}>📋 What happens next</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', lineHeight: 1.7 }}>
                  Our team will review your credentials within 2-3 working days. You will receive an email with your decision and, if
                  accepted, your company appointment and start date.
                </div>
              </div>

              <div style={{ marginBottom: 16 }}>
                <label htmlFor="skills" style={{ display: 'block', fontSize: 9, letterSpacing: '.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: 8 }}>
                  Your key skills
                </label>
                <textarea id="skills" name="skills" rows={3} placeholder="e.g. Python, network analysis, SIEM tools, penetration testing, OWASP..." className="field" />
              </div>

              <div style={{ marginBottom: 16 }}>
                <label htmlFor="certs" style={{ display: 'block', fontSize: 9, letterSpacing: '.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: 8 }}>
                  Certifications & qualifications
                </label>
                <textarea id="certs" name="certifications" rows={3} placeholder="e.g. CompTIA Security+, BSc Computer Science (2:1), CEH, AWS Cloud Practitioner..." className="field" />
              </div>

              <div style={{ marginBottom: 24 }}>
                <label style={{ display: 'block', fontSize: 9, letterSpacing: '.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: 8 }}>
                  Upload your CV (PDF preferred)
                </label>
                <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px dashed rgba(255,255,255,0.12)', borderRadius: 8, padding: 24, textAlign: 'center' }}>
                  <div style={{ fontSize: 24, marginBottom: 8 }}>📄</div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', marginBottom: 10 }}>Drag and drop your CV or click to browse</div>
                  <input type="file" name="cv" accept=".pdf,.doc,.docx" style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }} />
                </div>
              </div>

              <button type="submit" disabled={pending} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: 13, padding: 14, opacity: pending ? 0.7 : 1 }}>
                {pending ? 'Submitting…' : 'Submit application →'}
              </button>
              <p style={{ textAlign: 'center', marginTop: 12, fontSize: 11, color: 'rgba(255,255,255,0.2)' }}>
                You will receive an email confirmation immediately. Decision within 2-3 working days.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}