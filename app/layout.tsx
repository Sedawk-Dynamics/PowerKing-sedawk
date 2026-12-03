import type { Metadata, Viewport } from 'next';
import { Fraunces, Manrope } from 'next/font/google';
import Script from 'next/script';
import { IntroLoader, introScript } from '@/components/intro-loader';
import './globals.css';
import './hero.css';
import './interactions.css';
import './enhancements.css';
import './theme.css';

const display = Fraunces({ subsets: ['latin'], style: ['normal', 'italic'], axes: ['opsz', 'SOFT'], variable: '--font-display', display: 'swap' });
const sans = Manrope({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });

export const metadata: Metadata = {
  title: 'PowderKing | Pure Harvest, Premium Powders',
  description: 'Discover vegetable, spice and herbal powders from PowderKing Agro Foods, including turmeric, ginger, tomato, green chilli, moringa and onion. Bulk supply, custom packaging and private label solutions from Varanasi, India.',
};

export const viewport: Viewport = { themeColor: '#063f2c' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <body>
        <Script id="pk-intro" strategy="beforeInteractive">{introScript}</Script>
        <IntroLoader />
        {children}
      </body>
    </html>
  );
}
