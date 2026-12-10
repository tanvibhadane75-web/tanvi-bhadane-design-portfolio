import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Inter, Noto_Sans_Devanagari, Playfair_Display, Caveat } from 'next/font/google';

const sans = Inter({ subsets: ['latin'], variable: '--font-sans' });
const devanagari = Noto_Sans_Devanagari({ subsets: ['devanagari'], weight: ['400', '500', '600', '700'], variable: '--font-devanagari' });
const serif = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' });
const hand = Caveat({ subsets: ['latin'], variable: '--font-hand' });

export const metadata: Metadata = {
  title: 'Tanvi Bhadane | Design Journal & Portfolio',
  description:
    'A personal scrapbook-style portfolio by Tanvi Bhadane, focused on UI/UX design, product design, and UX research with a background in technology and data.',
  keywords: ['Tanvi Bhadane', 'UI/UX Design', 'Product Design', 'UX Research', 'portfolio', 'data analytics'],
  openGraph: {
    title: 'Tanvi Bhadane | Design Journal & Portfolio',
    description:
      'Selected projects, case notes, and personal interests from Tanvi Bhadane.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fbf8f2' },
    { media: '(prefers-color-scheme: dark)', color: '#171717' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

const themeInitScript = `
(function(){
  try {
    var saved = window.localStorage.getItem('tanvi-portfolio-theme');
    var theme = saved === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${sans.variable} ${serif.variable} ${hand.variable} ${devanagari.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
