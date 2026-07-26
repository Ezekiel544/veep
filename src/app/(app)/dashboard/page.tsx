import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import Link from 'next/link';
import { getSessionUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export const metadata: Metadata = { title: 'Dashboard — Vet2Mploy' };

export default async function DashboardPage() {
  const user = await getSessionUser(cookies());
  if (!user) redirect('/login');

  const [tasks, notifications, evidence] = await Promise.all([
    prisma.task.findMany({
      where: { assigneeId: user.id, status: { in: ['ASSIGNED', 'IN_PROGRESS'] } },
      include: { project: true },
      orderBy: { createdAt: 'desc' },
      take: 5,
    }),
    prisma.notification.findMany({ where: { userId: user.id }, orderBy: { createdAt: 'desc' }, take: 5 }),
    prisma.evidence.count({ where: { userId: user.id } }),
  ]);
  const completed = await prisma.task.count({ where: { assigneeId: user.id, status: 'COMPLETED' } });

  const isPending = user.status === 'PENDING';
  const isActive = user.status === 'ACTIVE';

  const stats: [string, string, string, string][] = [
    ['Trust Score', `${user.trustScore?.toFixed(0) ?? 0}/100`, '📊', '#818cf8'],
    ['Tasks Done', `${completed}`, isPending ? '🔒' : '✅', '#c084fc'],
    ['Evidence Docs', `${evidence}`, isPending ? '🔒' : '📁', '#f472b6'],
    ['Profile Views', '—', '👁️', '#34d399'],
  ];

  const progressSteps: [string, string, string][] = [
    ['📋', 'Application submitted', 'Complete'],
    ['🔍', 'Team review', 'In progress'],
    ['✉️', 'Acceptance letter', 'Pending'],
    ['🏢', 'Company induction', 'Pending'],
  ];

  return (
    <div>
      <div style={{ marginBottom: 28, display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 22, fontWeight: 700, color: '#fff', marginBottom: 4 }}>
            Good morning, {user.name?.split(' ')[0]}.
          </h1>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.3)' }}>
            {new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>
        {isActive && (
          <Link href="/workspace" className="btn btn-primary" style={{ fontSize: 11, padding: '9px 20px' }}>
            Go to workspace →
          </Link>
        )}
      </div>

      {isPending && (
        <div style={{ background: 'linear-gradient(135deg,rgba(99,102,241,0.08),rgba(139,92,246,0.05))', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 14, padding: 28, marginBottom: 28 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
            <div style={{ fontSize: 32 }}>⏳</div>
            <div>
              <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 16, fontWeight: 700, color: '#fff', marginBottom: 6 }}>Your application is under review</div>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', lineHeight: 1.7, maxWidth: 600, marginBottom: 16 }}>
                Our team is reviewing your CV and credentials. This typically takes 2-3 working days. You will receive an email when a
                decision has been made. If accepted, you will receive your acceptance letter and company appointment in the same email.
              </p>
              <div style={{ display: 'flex', gap: 0, flexWrap: 'wrap' }}>
                {progressSteps.map(([ic, label, status], i) => (
                  <div key={label} style={{ display: 'flex', alignItems: 'center' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '6px 12px',
                        borderRadius: 6,
                        background: status === 'Complete' ? 'rgba(34,197,94,0.08)' : status === 'In progress' ? 'rgba(99,102,241,0.08)' : 'rgba(255,255,255,0.02)',
                        border: `1px solid ${status === 'Complete' ? 'rgba(34,197,94,0.2)' : status === 'In progress' ? 'rgba(99,102,241,0.2)' : 'rgba(255,255,255,0.05)'}`,
                      }}
                    >
                      <span>{ic}</span>
                      <div>
                        <div style={{ fontSize: 10, fontWeight: 600, color: status === 'Complete' ? '#86efac' : status === 'In progress' ? '#a5b4fc' : 'rgba(255,255,255,0.3)' }}>{label}</div>
                        <div style={{ fontSize: 8, color: status === 'Complete' ? 'rgba(134,239,172,0.6)' : status === 'In progress' ? 'rgba(165,180,252,0.6)' : 'rgba(255,255,255,0.15)', fontFamily: "'JetBrains Mono',monospace" }}>
                          {status}
                        </div>
                      </div>
                    </div>
                    {i < 3 && <div style={{ width: 20, height: 1, background: 'rgba(255,255,255,0.08)' }} />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="rg-4" style={{ marginBottom: 24 }}>
        {stats.map(([label, val, ic, col]) => (
          <div key={label} className="hover-card" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, padding: 18, ['--hc-border' as any]: `${col}33` }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
              <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.25)', letterSpacing: '.1em', textTransform: 'uppercase' }}>{label}</div>
              <span style={{ fontSize: 16 }}>{ic}</span>
            </div>
            <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 24, fontWeight: 700, color: col }}>{val}</div>
          </div>
        ))}
      </div>

      <div className="rg-2-20">
        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, overflow: 'hidden' }}>
          <div style={{ padding: '16px 18px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.7)' }}>Active Tasks</div>
            {isActive && (
              <Link href="/tasks" style={{ fontSize: 10, color: '#818cf8' }}>
                View all →
              </Link>
            )}
          </div>
          <div style={{ padding: 12 }}>
            {tasks.length === 0 ? (
              <div style={{ padding: 24, textAlign: 'center', color: 'rgba(255,255,255,0.2)', fontSize: 12 }}>
                {isPending ? 'Tasks appear once your application is approved.' : 'No active tasks. Check your workspace.'}
              </div>
            ) : (
              tasks.map((task: (typeof tasks)[number]) => (
                <Link
                  key={task.id}
                  href={`/tasks/${task.id}`}
                  className="hover-card"
                  style={{
                    display: 'block',
                    padding: 12,
                    borderRadius: 8,
                    marginBottom: 6,
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    textDecoration: 'none',
                    ['--hc-border' as any]: 'rgba(99,102,241,0.3)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.75)' }}>{task.title}</div>
                    <span
                      style={{
                        fontSize: 8,
                        padding: '2px 7px',
                        borderRadius: 3,
                        border: '1px solid',
                        fontFamily: "'JetBrains Mono',monospace",
                        color: task.priority === 'HIGH' ? '#fca5a5' : task.priority === 'MEDIUM' ? '#fcd34d' : '#86efac',
                        borderColor: task.priority === 'HIGH' ? 'rgba(239,68,68,0.3)' : task.priority === 'MEDIUM' ? 'rgba(251,191,36,0.3)' : 'rgba(34,197,94,0.3)',
                        background: task.priority === 'HIGH' ? 'rgba(239,68,68,0.06)' : task.priority === 'MEDIUM' ? 'rgba(251,191,36,0.06)' : 'rgba(34,197,94,0.06)',
                      }}
                    >
                      {task.priority}
                    </span>
                  </div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.2)' }}>{task.project?.name}</div>
                </Link>
              ))
            )}
          </div>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, overflow: 'hidden' }}>
          <div style={{ padding: '16px 18px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.7)' }}>Notifications</div>
          </div>
          <div style={{ padding: 12 }}>
            {notifications.length === 0 ? (
              <div style={{ padding: 24, textAlign: 'center', color: 'rgba(255,255,255,0.2)', fontSize: 12 }}>No notifications yet.</div>
            ) : (
              notifications.map((n: (typeof notifications)[number]) => (
                <div
                  key={n.id}
                  style={{
                    padding: 12,
                    borderRadius: 8,
                    marginBottom: 6,
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    borderLeft: !n.read ? '2px solid rgba(99,102,241,0.4)' : undefined,
                  }}
                >
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginBottom: 4 }}>{n.title}</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', lineHeight: 1.6 }}>{n.message}</div>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, color: 'rgba(255,255,255,0.15)', marginTop: 6 }}>
                    {new Date(n.createdAt).toLocaleDateString('en-GB')}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}