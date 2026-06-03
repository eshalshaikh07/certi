import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/ThemeProvider';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  title: {
    default: 'CertifyPro — Advanced Certificate Generator',
    template: '%s | CertifyPro',
  },
  description:
    'Create stunning, professional certificates in minutes. Drag-and-drop editor, 15+ premium templates, bulk CSV generation, QR verification, and PDF export. The most powerful certificate generator for teams.',
  keywords: [
    'certificate generator',
    'online certificate maker',
    'certificate creator',
    'bulk certificate generator',
    'certificate of completion',
    'professional certificates',
    'certificate template',
  ],
  authors: [{ name: 'CertifyPro' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'CertifyPro',
    title: 'CertifyPro — Advanced Certificate Generator',
    description:
      'Create stunning certificates in minutes with drag-and-drop editor, 15+ premium templates, and bulk generation.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CertifyPro — Advanced Certificate Generator',
    description: 'Create stunning certificates in minutes.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body className="antialiased bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
