import type { Metadata } from 'next';
import { Orbitron, Space_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import StarfieldCanvas from '@/components/StarfieldCanvas';

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
  weight: ['400', '700', '900'],
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  variable: '--font-space-mono',
  weight: ['400', '700'],
});

export const metadata: Metadata = {
  title: 'CosmosHub — Beyond Earth, Into Infinity',
  description: 'Real-time NASA data, ISS tracking, space missions, and solar system exploration.',
  keywords: ['NASA', 'space', 'ISS tracker', 'astronomy', 'cosmos', 'planets'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${orbitron.variable} ${spaceMono.variable}`}>
      <body className="scanlines">
        <StarfieldCanvas />
        <Navbar />
        <main>{children}</main>
        <footer className="border-t border-cyan-500/10 py-12 text-center relative z-10">
          <p className="font-orbitron text-sm tracking-[4px] text-cyan-400 mb-3">
            COSMOS<span className="text-yellow-400">HUB</span>
          </p>
          <p className="text-xs text-cosmos-muted leading-7 tracking-wide">
            Powered by NASA Open APIs · ISS Tracker · APOD · Space Data<br />
            Built for explorers, dreamers, and cosmic wanderers.<br />
            <span className="text-cyan-400">data from api.nasa.gov · wheretheiss.at</span>
          </p>
        </footer>
      </body>
    </html>
  );
}
