import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Blog — Vet2Mploy' };

const posts = [
  { slug: 'experience-paradox', title: 'The Experience Paradox — Why Millions Cannot Get a Job', excerpt: 'Employers want experience. You need a job to get experience. Here is what the loop actually is and why nobody has solved it.', date: '10 Jun 2026', read: '8 min', cat: 'Industry', col: '#818cf8' },
  { slug: 'what-employers-want', title: 'What Employers Are Really Asking For When They Say "Experience"', excerpt: 'When a hiring manager says they want two years of experience, they are not asking for a timeline. They are asking something much harder.', date: '18 Jun 2026', read: '6 min', cat: 'Insights', col: '#c084fc' },
  { slug: 'verified-vs-certified', title: 'Verified vs Certified — Why Evidence Will Replace Credentials', excerpt: 'A certificate proves you finished. A Vet2Mploy profile proves how you performed when the work got real. These are not the same thing.', date: '25 Jun 2026', read: '7 min', cat: 'Product', col: '#f472b6' },
];

export default function BlogIndexPage() {
  return (
    <>
      <Nav />
      <section style={{ minHeight: '45vh', background: 'linear-gradient(160deg,#07070f,#0d0820)', display: 'flex', alignItems: 'flex-end', padding: 'calc(var(--nav) + 60px) 5% 56px' }}>
        <div className="inner">
          <div className="eyebrow" data-r>Insights</div>
          <h1 className="h-xl" style={{ marginBottom: 16 }} data-r data-d="1">
            <span style={{ color: '#fff' }}>Experience, employment,</span>
            <br />
            <span className="grad">and what comes next.</span>
          </h1>
          <p className="body" data-r data-d="2">Insights on the experience gap, verified hiring, and the future of professional employment.</p>
        </div>
      </section>
      <section className="section" style={{ background: '#06060e', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="inner" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          {posts.map((post, i) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="hover-row rg-blog-row"
              data-r
              data-d={i + 1}
              style={{ padding: '32px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', textDecoration: 'none' }}
            >
              <div>
                <div style={{ fontSize: 9, color: post.col, letterSpacing: '.12em', textTransform: 'uppercase', marginBottom: 6, fontFamily: "'JetBrains Mono',monospace" }}>{post.cat}</div>
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, color: 'rgba(255,255,255,0.2)', marginBottom: 2 }}>{post.date}</div>
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, color: 'rgba(255,255,255,0.15)' }}>{post.read} read</div>
              </div>
              <div>
                <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 18, fontWeight: 700, color: 'rgba(255,255,255,0.85)', marginBottom: 10, letterSpacing: '-.01em', lineHeight: 1.2 }}>{post.title}</h2>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', lineHeight: 1.75, maxWidth: 580, marginBottom: 14 }}>{post.excerpt}</p>
                <span style={{ fontSize: 11, color: post.col, borderBottom: `1px solid ${post.col}44`, paddingBottom: 1 }}>Read article →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}