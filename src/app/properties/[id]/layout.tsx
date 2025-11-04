import type { Metadata } from 'next'
import Script from 'next/script'

type Props = { params: { id: string } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/properties/${params.id}`, { cache: 'no-store' })
    if (res.ok) {
      const property = await res.json()
      const title = property.title || `Property ${params.id}`
      const description = property.description ? String(property.description).slice(0, 160) : 'Property details'
      return {
        title,
        description,
        alternates: { canonical: `/properties/${params.id}` },
        openGraph: {
          title,
          description,
          url: `/properties/${params.id}`,
          images: property.images && property.images[0] ? [{ url: property.images[0] }] : undefined,
          type: 'article',
        },
      }
    }
  } catch {}
  return {
    title: `Property ${params.id}`,
    alternates: { canonical: `/properties/${params.id}` },
  }
}

export default function PropertyDetailLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Script id="ld-breadcrumb-property" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
            { '@type': 'ListItem', position: 2, name: 'Properties', item: '/properties' },
          ],
        })}
      </Script>
      {children}
    </>
  )
}


