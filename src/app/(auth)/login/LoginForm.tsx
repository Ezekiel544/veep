'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { loginAction, type LoginState } from './actions';

const demoAccounts: [string, string][] = [
  ['admin@vet2mploy.com', 'Admin panel'],
  ['stanley@vet2mploy.com', 'Candidate view'],
  ['employer@techcorp.com', 'Employer portal'],
];

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn btn-primary" disabled={pending} style={{ width: '100%', justifyContent: 'center', fontSize: 13, padding: 13, marginTop: 4, opacity: pending ? 0.7 : 1 }}>
      {pending ? 'Signing in…' : 'Sign in →'}
    </button>
  );
}

export default function LoginForm() {
  const [state, formAction] = useFormState<LoginState, FormData>(loginAction, {});

  return (
    <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: 32 }}>
      {state?.error && (
        <div style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 8, padding: 12, fontSize: 12, color: '#fca5a5', marginBottom: 20 }}>
          {state.error}
        </div>
      )}
      <form action={formAction} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {[
          ['email', 'Email', 'email', 'you@email.com'],
          ['password', 'Password', 'password', '••••••••'],
        ].map(([id, label, type, ph]) => (
          <div key={id}>
            <label htmlFor={id} style={{ display: 'block', fontSize: 9, letterSpacing: '.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: 8 }}>
              {label}
            </label>
            <input id={id} name={id} type={type} placeholder={ph} required className="field" />
          </div>
        ))}
        <SubmitButton />
      </form>
      <div style={{ marginTop: 20, paddingTop: 20, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.2)', letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: 10, fontFamily: "'JetBrains Mono',monospace" }}>
          Demo accounts
        </div>
        {demoAccounts.map(([email, label]) => (
          <div key={email} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, padding: '4px 0', color: 'rgba(255,255,255,0.2)' }}>
            <span style={{ fontFamily: "'JetBrains Mono',monospace" }}>{email}</span>
            <span>{label}</span>
          </div>
        ))}
        <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.15)', marginTop: 4, fontFamily: "'JetBrains Mono',monospace" }}>password: demo123</div>
      </div>
    </div>
  );
}
