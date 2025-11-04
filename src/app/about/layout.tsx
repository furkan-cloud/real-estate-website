import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about RealEstate, our mission, values, and team.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About RealEstate',
    description: 'Learn about RealEstate, our mission, values, and team.',
    url: '/about',
  },
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children
}


