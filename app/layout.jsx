import { DM_Sans, Instrument_Serif, Manrope } from 'next/font/google'
import '../src/index.css'
import '../src/App.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
})

export const metadata = {
  title: 'Oddora — Independent Creative Studio',
  description:
    'Oddora is an independent design and development studio crafting distinctive brands, accessible websites, and focused digital campaigns.',
  keywords: [
    'design agency',
    'creative studio',
    'brand identity',
    'web development',
    'UI/UX design',
    'digital marketing',
    'Oddora',
  ],
  icons: {
    icon: '/favicon.svg?v=oddora-20261230',
    shortcut: '/favicon.svg?v=oddora-20261230',
  },
  openGraph: {
    title: 'Oddora — Independent Creative Studio',
    description:
      'Turning ambitious ideas into distinctive brands and digital experiences.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Oddora',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Oddora — Independent Creative Studio',
    description:
      'Turning ambitious ideas into distinctive brands and digital experiences.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4f3ee' },
    { media: '(prefers-color-scheme: dark)', color: '#10110e' },
  ],
}

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('oddora-theme');
    var theme = (stored === 'dark' || stored === 'light')
      ? stored
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
  } catch (e) {}
})();
`

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${manrope.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
