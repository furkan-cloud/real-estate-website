import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with RealEstate – phone, email, address, and hours.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact RealEstate',
    description: 'Get in touch with RealEstate – phone, email, address, and hours.',
    url: '/contact',
  },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}


