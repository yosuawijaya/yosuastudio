import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ScrollToTop from '@/components/ui/ScrollToTop'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter'
})

export const metadata: Metadata = {
  title: 'Yosua Studio - Design. Code. Inspire.',
  description: 'Modern portfolio showcasing creative design and innovative web development solutions. Specializing in Next.js, React, and cutting-edge web technologies.',
  keywords: 'portfolio, web developer, designer, Next.js, React, Framer Motion, glassmorphism',
  authors: [{ name: 'Yosua Studio' }],
  creator: 'Yosua Studio',
  publisher: 'Yosua Studio',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://yosua-studio.vercel.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Yosua Studio - Design. Code. Inspire.',
    description: 'Modern portfolio showcasing creative design and innovative web development solutions.',
    url: 'https://yosua-studio.vercel.app',
    siteName: 'Yosua Studio',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Yosua Studio Portfolio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yosua Studio - Design. Code. Inspire.',
    description: 'Modern portfolio showcasing creative design and innovative web development solutions.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-dark-bg text-white antialiased">
        <Navbar />
        <main className="relative">
          {children}
        </main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  )
}
