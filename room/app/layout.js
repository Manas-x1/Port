import { Modak } from 'next/font/google';
import localFont from 'next/font/local';
import './globals.css';

// Latin subsets only, from Google Fonts (Dela Gothic One, Zen Kaku Gothic New; both OFL).
// next/font/google would ship and preload about 120 Japanese subsets this page never shows.
const display = localFont({ src: './fonts/dela-gothic-one.woff2', weight: '400', variable: '--display' });
const body = localFont({
  src: [
    { path: './fonts/zen-kaku-400.woff2', weight: '400' },
    { path: './fonts/zen-kaku-700.woff2', weight: '700' },
  ],
  variable: '--body',
});

// Painted Hindi signs in the bazaar; only downloaded by pages that draw with it
const hindi = Modak({ weight: '400', subsets: ['devanagari'], preload: false, variable: '--hindi' });

export const metadata = {
  title: "Manas Upadhyay's room",
  description: 'A drawn 3D room. Click the things in it to see films, 3D work and who made them.',
};
export const viewport = { themeColor: '#050507' };

export default function Layout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${hindi.variable}`}>
      <body>{children}</body>
    </html>
  );
}
