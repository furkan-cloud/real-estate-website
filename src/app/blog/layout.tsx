import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Real estate insights, tips, and market updates from RealEstate.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'RealEstate Blog',
    description: 'Real estate insights, tips, and market updates from RealEstate.',
    url: '/blog',
  },
}

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children
}


