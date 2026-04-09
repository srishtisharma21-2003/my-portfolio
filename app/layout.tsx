import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Srishti Sharma - Full-Stack Developer & Girl in Tech',
  description: 'Explore the portfolio of Srishti Sharma, a passionate full-stack developer dedicated to empowering women in technology. View projects, skills, and achievements.',
  generator: 'v0.app',
  keywords: ['developer', 'full-stack', 'java', 'spring boot', 'react', 'women in tech', 'girl coder'],
  authors: [{ name: 'Srishti Sharma' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://srishti-portfolio.com',
    title: 'Srishti Sharma - Full-Stack Developer',
    description: 'Full-stack developer passionate about empowering women in tech',
    images: [
      {
        url: 'https://srishti-portfolio.com/og-image.png',
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Srishti Sharma - Full-Stack Developer',
    description: 'Full-stack developer passionate about empowering women in tech',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f1419' },
  ],
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
