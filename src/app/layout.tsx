import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PLAYFORGE // Cyber-Arcade for HTML5 & Three.js Games',
  description: 'Next-generation retro-cyber arcade portal running high-performance HTML5 canvas and Three.js 3D web games on Cloudflare.',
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
