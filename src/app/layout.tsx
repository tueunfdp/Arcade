import type { Metadata } from 'next';
import './globals.css';

const SITE_URL = 'https://playpal.tech';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'PlayPal — Free Online HTML5, Flash & Retro Console Arcade',
    template: '%s | PlayPal',
  },
  description:
    'Play 800+ free online games instantly in your browser on PlayPal: HTML5 originals, Flash classics via Ruffle, and retro NES, SNES, GBC, GBA, N64, NDS, and PS1 games.',
  keywords: [
    'PlayPal',
    'free online games',
    'HTML5 games',
    'Flash games',
    'Ruffle',
    'retro games online',
    'NES emulator online',
    'SNES games',
    'N64 games',
    'GBA games',
    'browser arcade',
  ],
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/playpal-logo.png',
    apple: '/playpal-logo.png',
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'PlayPal',
    title: 'PlayPal — Free Online HTML5, Flash & Retro Console Arcade',
    description:
      'Play 800+ free HTML5, Flash, NES, SNES, GBC, GBA, N64, NDS, and PS1 games directly in your browser.',
    images: [
      {
        url: '/playpal-logo.png',
        width: 512,
        height: 512,
        alt: 'PlayPal Arcade',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PlayPal — Free Online HTML5, Flash & Retro Console Arcade',
    description:
      'Play 800+ free HTML5, Flash, NES, SNES, GBC, GBA, N64, NDS, and PS1 games directly in your browser.',
    images: ['/playpal-logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen flex flex-col antialiased selection:bg-cyan-400 selection:text-slate-950 relative">
        {children}
      </body>
    </html>
  );
}
