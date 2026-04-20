import type { Metadata, Viewport } from 'next';
import { Inter, Source_Serif_4 } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['400', '500', '600', '700'],
});

/**
 * Page metadata. Keeps the social-share preview professional when the demo
 * URL is pasted into LinkedIn, Slack, or an email — first impressions matter
 * for a portfolio piece.
 */
export const metadata: Metadata = {
  title: 'Procedure Compliance Checker — AI review for aerospace procedures',
  description:
    'Drop a procedure document and get a structured compliance report against eight aerospace standards in ~30 seconds. A portfolio prototype of Epsilon3’s Adapt with AI workflow, built by Larry Zhang.',
  applicationName: 'Procedure Compliance Checker',
  authors: [{ name: 'Larry Zhang' }],
  openGraph: {
    title: 'Procedure Compliance Checker',
    description:
      'AI compliance review for aerospace procedure documents. Portfolio demo by Larry Zhang.',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Procedure Compliance Checker',
    description:
      'AI compliance review for aerospace procedure documents. Portfolio demo by Larry Zhang.',
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#faf9f5',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${sourceSerif.variable}`}>
      <body className="min-h-screen font-[family-name:var(--font-inter)]">
        {children}
      </body>
    </html>
  );
}
