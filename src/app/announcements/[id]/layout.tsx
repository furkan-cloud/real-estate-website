import type { Metadata } from 'next'
import Script from 'next/script'

type Props = { params: { id: string } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/announcements/${params.id}`, { cache: 'no-store' })
    if (res.ok) {
      const announcement = await res.json()
      const title = announcement.title || `Announcement ${params.id}`
      const description = announcement.content ? String(announcement.content).slice(0, 160) : 'Announcement details'
      return {
        title,
        description,
        alternates: { canonical: `/announcements/${params.id}` },
        openGraph: {
          title,
          description,
          url: `/announcements/${params.id}`,
          type: 'article',
        },
      }
    }
  } catch {}
  return {
    title: `Announcement ${params.id}`,
    alternates: { canonical: `/announcements/${params.id}` },
  }
}

export default function AnnouncementDetailLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Script id="ld-breadcrumb-ann" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
            { '@type': 'ListItem', position: 2, name: 'Announcements', item: '/announcements' },
          ],
        })}
      </Script>
      {children}
    </>
  )
}


