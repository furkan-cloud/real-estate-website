import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Announcements',
  description: 'Latest announcements and updates from RealEstate.',
  alternates: { canonical: '/announcements' },
  openGraph: {
    title: 'RealEstate Announcements',
    description: 'Latest announcements and updates from RealEstate.',
    url: '/announcements',
  },
}

export default function AnnouncementsLayout({ children }: { children: React.ReactNode }) {
  return children
}


