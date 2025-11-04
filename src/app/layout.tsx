import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://example.com'),
  title: {
    default: 'RealEstate – Find Your Dream Home',
    template: '%s | RealEstate',
  },
  description: 'Discover properties, read market insights, and contact our team to buy or sell real estate confidently.',
  applicationName: 'RealEstate',
  generator: 'Next.js',
  keywords: ['real estate', 'properties', 'homes', 'apartments', 'buy', 'sell', 'rent'],
  authors: [{ name: 'RealEstate' }],
  creator: 'RealEstate',
  publisher: 'RealEstate',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: 'https://example.com',
    title: 'RealEstate – Find Your Dream Home',
    description: 'Browse properties and real estate insights to make smarter moves.',
    siteName: 'RealEstate',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'RealEstate',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RealEstate – Find Your Dream Home',
    description: 'Browse properties and real estate insights to make smarter moves.',
    images: ['/og-image.png'],
    creator: '@realestate',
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
  category: 'real_estate',
}

export const viewport: Viewport = {
  themeColor: '#2563EB',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Organization and Site JSON-LD */}
        <Script id="ld-org" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'RealEstate',
            url: 'https://example.com',
            logo: 'https://example.com/favicon.ico',
            sameAs: [],
          })}
        </Script>
        <Script id="ld-website" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'RealEstate',
            url: 'https://example.com',
            potentialAction: {
              '@type': 'SearchAction',
              target: 'https://example.com/properties?location={search_term_string}',
              'query-input': 'required name=search_term_string',
            },
          })}
        </Script>
        <main id="main-content">{children}</main>
      </body>
    </html>
  )
}