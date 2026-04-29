import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { Header } from './header'
import { Footer } from './footer'
import { ThemeProvider } from 'next-themes'
import { WEBSITE_URL } from '@/lib/constants'

const SITE_TITLE = 'Rukundo Joseph — Software Engineer'
const SITE_DESCRIPTION =
  'Software Engineer focused on backend systems and data-driven applications. Builds production platforms across asset management and financial systems.'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(WEBSITE_URL),
  alternates: {
    canonical: '/',
  },
  title: {
    default: SITE_TITLE,
    template: '%s | Rukundo Joseph',
  },
  description: SITE_DESCRIPTION,
  applicationName: 'Rukundo Joseph',
  generator: 'Next.js',
  keywords: [
    'Rukundo Joseph',
    'Software Engineer',
    'Backend Engineer',
    'Backend Developer',
    'Data Systems Engineer',
    'API Design',
    'Django',
    'Node.js',
    'Express',
    'Next.js',
    'TypeScript',
    'Python',
    'PostgreSQL',
    'MongoDB',
    'AWS',
    'Docker',
    'Supabase',
    'Kigali',
    'Rwanda',
    'Africa',
  ],
  authors: [{ name: 'Rukundo Joseph', url: WEBSITE_URL }],
  creator: 'Rukundo Joseph',
  publisher: 'Rukundo Joseph',
  category: 'technology',
  formatDetection: {
    email: false,
    telephone: false,
    address: false,
  },
  openGraph: {
    type: 'profile',
    locale: 'en_US',
    url: WEBSITE_URL,
    siteName: 'Rukundo Joseph',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/cover.jpg',
        width: 1200,
        height: 630,
        alt: 'Rukundo Joseph — Software Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/cover.jpg'],
    creator: '@RukundoJoseph',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
  },
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Rukundo Joseph',
  givenName: 'Joseph',
  familyName: 'Rukundo',
  url: WEBSITE_URL,
  image: `${WEBSITE_URL}/cover.jpg`,
  jobTitle: 'Software Engineer (Backend & Data Systems)',
  description: SITE_DESCRIPTION,
  email: 'mailto:josephrukundo2002@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Kigali',
    addressCountry: 'RW',
  },
  knowsAbout: [
    'Backend Engineering',
    'API Design',
    'Data Workflows',
    'System Design',
    'Django',
    'Node.js',
    'Next.js',
    'TypeScript',
    'Python',
    'PostgreSQL',
    'MongoDB',
    'AWS',
    'Docker',
  ],
  sameAs: [
    'https://github.com/Rukundojoseph',
    'https://www.linkedin.com/in/rukundo-joseph-67b2b4238',
  ],
}

const geist = Geist({
  variable: '--font-geist',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geist.variable} ${geistMono.variable} bg-white tracking-tight antialiased dark:bg-zinc-950`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider
          enableSystem={true}
          attribute="class"
          storageKey="theme"
          defaultTheme="system"
        >
          <div className="flex min-h-screen w-full flex-col font-[family-name:var(--font-inter-tight)]">
            <div className="relative mx-auto w-full max-w-screen-sm flex-1 px-4 pt-20">
              <Header />
              {children}
              <Footer />
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
