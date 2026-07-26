import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata: Metadata = { title: 'How It Works — Vet2Mploy' };

const steps = [
  { n: '01', icon: '📋', title: 'Create your account and upload your credentials', detail: 'Register with your email. Upload your CV, list your skills, and add any certifications or qualifications. The more detail you provide, the better matched your company placement will be. All uploads are kept securely and reviewed only by our verification team.', sub: 'What to include: CV (PDF), skills list, degree certificates, professional certifications, portfolio links' },
  { n: '02', icon: '🔍', title: 'Our team reviews and verifies your profile', detail: 'Within 2-3 working days our team manually reviews your CV, checks your credentials, and assesses your suitability for your chosen role track. We may contact you with questions. You will receive a status update by email throughout the process.', sub: 'Timeline: Most candidates receive a decision within 48-72 working hours' },
  { n: '03', icon: '✉️', title: 'You receive an acceptance letter and company appointment', detail: 'Successful candidates receive an official acceptance letter by email with details of the simulated company they have been appointed to. The letter includes your start date, your role title, your line manager, your department, and your company overview.', sub: 'What you receive: Acceptance letter, company brief, manager introduction, start date' },
  { n: '04', icon: '🏢', title: 'Induction and onboarding', detail: 'On your start date you receive a full induction pack. You meet your line manager and team members. You receive your company credentials and workspace access. Your manager briefs you on your first project and sets your initial expectations. This mirrors a real first week at work.', sub: 'Induction includes: Welcome email from manager, team introductions, project brief, company policies, workspace walkthrough' },
  { n: '05', icon: '💬', title: 'Your manager assigns your first task', detail: 'Your line manager sends you a professional task brief via the workspace. The brief is realistic, detailed, and exactly what a junior professional in your field would receive in a real job. You can ask clarifying questions and your manager responds as a real manager would.', sub: 'Task types: Reports, analysis, reviews, presentations, code, designs — specific to your role' },
  { n: '06', icon: '👥', title: 'Work with your colleagues and team', detail: 'During your tasks, colleagues in your team message you, share updates, and ask for input. This creates the real dynamics of a workplace — not just a manager, but a whole team. How you communicate and collaborate is part of your assessment.', sub: 'Team dynamics: Peer messages, cross-team requests, collaborative tasks, real workplace pressure' },
  { n: '07', icon: '📤', title: 'Submit your work and receive feedback', detail: 'When your work is complete you submit it through the platform. It is timestamped and given a SHA-256 cryptographic fingerprint — it cannot be altered after submission. Your manager reviews your submission and provides professional written feedback.', sub: 'Evidence: All submissions stored permanently, SHA-256 verified, downloadable by employers' },
  { n: '08', icon: '🔏', title: 'Your verified profile updates automatically', detail: 'Every piece of work you complete adds to your verified profile. Your trust score updates based on your performance across all four dimensions. Your evidence timeline grows. Employers can view your profile at any point and see exactly what you have done and how well you did it.', sub: 'Scoring: Technical quality, communication, structure and completeness, professional judgement' },
];

const dimensions = [
  ['25%', 'Technical Quality', 'Is the work accurate, thorough, and professionally sound? Does it reflect the standard of a real professional in this field?', '#818cf8'],
  ['25%', 'Communication', 'Clear professional writing throughout. Tone, language, and clarity assessed across all messages and submissions.', '#c084fc'],
  ['25%', 'Structure & Completeness', 'Did they address all requirements? Is the work well-organised and complete? Did they flag blockers proactively?', '#f472b6'],
  ['25%', 'Professional Judgement', 'How did they handle ambiguity, unexpected changes, and complications? Did they make the right calls under pressure?', '#34d399'],
];

const faqs: [string, string][] = [
  ['Is this a real job?', 'It is a professional placement in a simulated company environment. The work is real — identical to what a junior professional in your field would receive. Your manager is a real professional persona with genuine workplace behaviour. The evidence is real. The company is a structured simulation, but everything you do inside it is treated as professional performance.'],
  ['How long does the verification take?', 'Most candidates receive a decision within 2-3 working days of submitting their credentials. We may contact you with questions during this period. You will receive email updates throughout.'],
  ['What if I am not accepted?', 'We provide constructive feedback to all candidates who are not accepted on their first application. Many candidates reapply after addressing the feedback and are accepted on their second attempt.'],
  ['Can I do more than one role?', 'You start with one role track. Additional tracks will be available to unlock based on your performance and progression inside the platform.'],
  ['How do employers see my profile?', 'Your public profile URL is shareable with any employer. They see your trust score, competency breakdown, the actual work you submitted, your manager feedback, and your SHA-256 verified evidence records. Nothing can be altered after submission.'],
  ['Is Vet2Mploy free?', 'Applying is completely free. There are optional premium features available to candidates who want enhanced profile visibility or additional role tracks. Employer access is paid.'],
];

export default function HowItWorksPage() {
  return (
    <>
      <Nav />
      <section style={{ minHeight: '60vh', background: 'linear-gradient(160deg,#07070f,#0d0820)', display: 'flex', alignItems: 'flex-end', padding: 'calc(var(--nav) + 60px) 5% 64px', position: 'relative', overflow: 'hidden' }}>
        <div className="orb" style={{ width: 500, height: 400, background: 'radial-gradient(circle,rgba(99,102,241,0.15),transparent 70%)', top: -80, right: 0 }} />
        <div className="inner" style={{ position: 'relative' }}>
          <div className="eyebrow" data-r>How It Works</div>
          <h1 className="h-xl" style={{ color: '#fff', marginBottom: 8 }} data-r data-d="1">From application</h1>
          <h1 className="h-xl grad" style={{ marginBottom: 20 }} data-r data-d="2">to first day at work.</h1>
          <p className="body" style={{ maxWidth: 560 }} data-r data-d="3">
            Vet2Mploy is not a course or a certificate program. It is a professional placement. You apply, we vet you, we place you in a
            real company environment, and you work with a real manager and team.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: '#06060e' }}>
        <div className="inner">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0, border: '1px solid rgba(255,255,255,0.06)', borderRadius: 14, overflow: 'hidden' }}>
            {steps.map((step, i) => (
              <div key={step.n} data-r data-d={Math.min(i + 1, 5)} className="rg-step-how" style={{ gap: 0, alignItems: 'stretch', borderBottom: i < 7 ? '1px solid rgba(255,255,255,0.05)' : undefined, background: 'rgba(255,255,255,0.01)' }}>
                <div style={{ padding: '24px 0 22px 20px', display: 'flex', alignItems: 'flex-start', borderRight: '1px solid rgba(255,255,255,0.05)' }}>
                  <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: 'rgba(139,92,246,0.5)' }}>{step.n}</span>
                </div>
                <div style={{ padding: '24px 14px', display: 'flex', alignItems: 'flex-start', borderRight: '1px solid rgba(255,255,255,0.05)', fontSize: 22 }}>{step.icon}</div>
                <div style={{ padding: '24px 32px' }}>
                  <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.85)', marginBottom: 8 }}>{step.title}</div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', lineHeight: 1.8, maxWidth: 640, marginBottom: 10 }}>{step.detail}</div>
                  <div style={{ fontSize: 10, color: 'rgba(139,92,246,0.5)', fontFamily: "'JetBrains Mono',monospace", lineHeight: 1.6 }}>{step.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'linear-gradient(180deg,#07070f,#0a0a18)', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="inner">
          <div className="eyebrow" data-r>How You Are Scored</div>
          <h2 className="h-lg" style={{ marginBottom: 36 }} data-r data-d="1">
            <span style={{ color: '#fff' }}>Four dimensions. </span>
            <span className="grad">Not just the output.</span>
          </h2>
          <div className="rg-4-0" style={{ border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, overflow: 'hidden' }}>
            {dimensions.map(([pct, title, desc, col], i) => (
              <div key={title} data-r data-d={i + 1} style={{ padding: '24px 20px', borderRight: i < 3 ? '1px solid rgba(255,255,255,0.06)' : undefined, background: 'rgba(255,255,255,0.01)' }}>
                <div style={{ fontSize: 28, fontWeight: 700, color: col, fontFamily: "'Space Grotesk',sans-serif", marginBottom: 8 }}>{pct}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.75)', marginBottom: 8, fontFamily: "'Space Grotesk',sans-serif" }}>{title}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)', lineHeight: 1.7 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: '#06060e', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="inner">
          <div className="eyebrow" data-r>Common Questions</div>
          <h2 className="h-lg" style={{ marginBottom: 36 }} data-r data-d="1">
            <span style={{ color: '#fff' }}>Frequently </span>
            <span className="grad">asked.</span>
          </h2>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            {faqs.map(([q, a], i) => (
              <div key={q} data-r data-d={Math.min(i + 1, 4)} className="rg-2-48" style={{ padding: '22px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.75)' }}>{q}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', lineHeight: 1.8 }}>{a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 5%', background: 'linear-gradient(135deg,#07070f,#0d0820)', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="inner">
          <h2 className="h-lg" style={{ marginBottom: 16 }} data-r>
            <span style={{ color: '#fff' }}>Ready to apply?</span>
          </h2>
          <p className="body" style={{ maxWidth: 420, margin: '0 auto 32px' }} data-r data-d="1">
            Create your account, upload your credentials, and let our team review your application. Free to start.
          </p>
          <Link href="/register" className="btn btn-primary" style={{ fontSize: 13, padding: '14px 32px' }} data-r data-d="2">
            Apply now — it&apos;s free →
          </Link>
        </div>
      </section>
      <Footer />
    </>
  );
}