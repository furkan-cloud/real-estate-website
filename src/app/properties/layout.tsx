import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Properties',
  description: 'Browse properties for sale or rent with detailed filters and insights.',
  alternates: { canonical: '/properties' },
  openGraph: {
    title: 'Properties – RealEstate',
    description: 'Browse properties for sale or rent with detailed filters and insights.',
    url: '/properties',
  },
}

export default function PropertiesLayout({ children }: { children: React.ReactNode }) {
  return children
}


