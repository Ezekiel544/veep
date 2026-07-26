'use client';

import { useState, FormEvent } from 'react';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Link from 'next/link';

const contactRows: [string, string, string | null][] = [
  ['Company', 'Phexara Ltd · Derby, United Kingdom', null],
  ['Website', 'phexara.co.uk', 'https://phexara.co.uk'],
  ['LinkedIn', 'linkedin.com/company/phexara-ltd', 'https://www.linkedin.com/company/phexara-ltd/'],
  ['Response', '2 working days for all enquiries', null],
];

const quickLinks: [string, string][] = [
  ['Apply for a place', '/register'],
  ['Employer portal', '/login'],
  ['How it works', '/how-it-works'],
];

export default function ContactPage() {
  const [done, setDone] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    setDone(true);
  }

  return (
    <>
      <Nav />
      <section style={{ minHeight: '55vh', background: 'linear-gradient(160deg,#07070f,#0d0820)', display: 'flex', alignItems: 'flex-end', padding: 'calc(var(--nav) + 60px) 5% 64px' }}>
        <div className="inner">
          <div className="eyebrow" data-r>Contact</div>
          <h1 className="h-xl" style={{ color: '#fff', marginBottom: 8 }} data-r data-d="1">We are a small team</h1>
          <h1 className="h-xl grad" style={{ marginBottom: 20 }} data-r data-d="2">building something big.</h1>
          <p className="body" style={{ maxWidth: 480 }} data-r data-d="3">We read every message. We respond to every serious enquiry. Give us 2 working days.</p>
        </div>
      </section>
      <section className="section" style={{ background: '#06060e', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="inner grid2">
          <div>
            <div className="eyebrow" data-r>Send a message</div>
            {done ? (
              <div style={{ background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: 12, padding: 32, textAlign: 'center' }} data-r>
                <div style={{ fontSize: 32, marginBottom: 12 }}>✓</div>
                <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 16, fontWeight: 700, color: '#fff', marginBottom: 6 }}>Message received.</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>We will get back to you within 2 working days.</div>
              </div>
            ) : (
              <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }} data-r data-d="1">
                {[
                  ['name', 'Your name', 'text', 'Full name'],
                  ['email', 'Email address', 'email', 'you@email.com'],
                ].map(([id, label, type, ph]) => (
                  <div key={id}>
                    <label htmlFor={id} style={{ display: 'block', fontSize: 9, letterSpacing: '.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: 8 }}>
                      {label}
                    </label>
                    <input id={id} name={id} type={type} placeholder={ph} required className="field" />
                  </div>
                ))}
                <div>
                  <label htmlFor="subject" style={{ display: 'block', fontSize: 9, letterSpacing: '.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: 8 }}>
                    Topic
                  </label>
                  <select id="subject" name="subject" defaultValue="" className="field">
                    <option value="">Select a topic</option>
                    <option value="candidate">Candidate question</option>
                    <option value="employer">Employer enquiry</option>
                    <option value="university">University partnership</option>
                    <option value="press">Press enquiry</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="msg" style={{ display: 'block', fontSize: 9, letterSpacing: '.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: 8 }}>
                    Message
                  </label>
                  <textarea id="msg" name="message" required rows={5} placeholder="Tell us what is on your mind..." className="field" />
                </div>
                <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start', fontSize: 12, padding: '12px 28px' }}>
                  Send message →
                </button>
              </form>
            )}
          </div>
          <div data-r data-d="2">
            <div className="eyebrow">Other ways to reach us</div>
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              {contactRows.map(([label, val, href]) => (
                <div key={label} style={{ display: 'grid', gridTemplateColumns: '100px 1fr', gap: 16, padding: '16px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', alignItems: 'baseline' }}>
                  <div style={{ fontSize: 9, letterSpacing: '.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.2)' }}>{label}</div>
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: 1, display: 'inline' }}>
                      {val} ↗
                    </a>
                  ) : (
                    <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.3)' }}>{val}</div>
                  )}
                </div>
              ))}
            </div>
            <div style={{ marginTop: 28, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, padding: 20 }}>
              <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginBottom: 12 }}>Quick links</div>
              {quickLinks.map(([l, h]) => (
                <Link key={l} href={h} className="hover-link" style={{ display: 'block', fontSize: 12, color: 'rgba(255,255,255,0.3)', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  {l} →
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
