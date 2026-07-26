import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function BlogPostPage() {
  return (
    <>
      <Nav />
      <div style={{ paddingTop: 'calc(var(--nav) + 48px)', minHeight: '100vh', background: '#06060e' }}>
        <div style={{ maxWidth: 720, margin: '0 auto', padding: '48px 5% 80px' }}>
          <Link
            href="/blog"
            style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: 'rgba(255,255,255,0.25)', letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: 32, display: 'inline-block' }}
          >
            ← All articles
          </Link>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.3)', lineHeight: 1.8 }}>
            Full article · <Link href="/blog" style={{ color: '#818cf8' }}>View all articles →</Link>
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
}
