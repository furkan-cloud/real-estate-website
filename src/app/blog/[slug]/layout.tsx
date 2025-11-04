import type { Metadata } from 'next'
import Script from 'next/script'

type Props = { params: { slug: string } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/blogs/${params.slug}`, { cache: 'no-store' })
    if (res.ok) {
      const blog = await res.json()
      const title = blog.title || params.slug
      const description = blog.excerpt || (blog.content ? String(blog.content).slice(0, 160) : 'Blog post')
      return {
        title,
        description,
        alternates: { canonical: `/blog/${params.slug}` },
        openGraph: {
          title,
          description,
          url: `/blog/${params.slug}`,
          images: blog.featuredImage ? [{ url: blog.featuredImage }] : undefined,
          type: 'article',
        },
      }
    }
  } catch {}
  return {
    title: params.slug,
    alternates: { canonical: `/blog/${params.slug}` },
  }
}

export default function BlogDetailLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Script id="ld-breadcrumb-blog" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: '/blog' },
          ],
        })}
      </Script>
      {children}
    </>
  )
}


