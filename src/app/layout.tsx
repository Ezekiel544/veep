import type { Metadata } from 'next';
import ClientEffects from '@/components/ClientEffects';
import './globals.css';

export const metadata: Metadata = {
  title: 'Vet2Mploy — Verifiable Experience Employability Platform',
  description:
    'Get real, verifiable professional experience. Upload your CV, get vetted, join a company, work with a real manager. Employers read evidence not CVs.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ClientEffects />
        <div style={{ display: 'contents' }}>{children}</div>
      </body>
    </html>
  );
}
