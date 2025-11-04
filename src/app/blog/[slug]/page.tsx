'use client'

import Link from 'next/link'
import HeaderNav from '@/components/HeaderNav'
import { useState, useEffect } from 'react'
import Script from 'next/script'
import { Home, Calendar, User, Tag, ArrowLeft, Clock, Share2, BookOpen } from 'lucide-react'
import ShareButton from '@/components/ShareButton'

interface Blog {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  featuredImage: string
  tags: string[]
  isPublished: boolean
  publishedAt: string
  createdAt: string
  updatedAt: string
  user: {
    id: string
    name: string
    email: string
  }
}

interface BlogPageProps {
  params: {
    slug: string
  }
}

export default function BlogDetailPage({ params }: BlogPageProps) {
  const [blog, setBlog] = useState<Blog | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await fetch(`/api/blogs/${params.slug}`)
        const data = await response.json()
        if (response.ok) {
          setBlog(data)
        }
      } catch (error) {
        console.error('Error fetching blog:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchBlog()
  }, [params.slug])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Blog Post Not Found</h3>
          <p className="text-gray-600 mb-4">The blog post you're looking for doesn't exist.</p>
          <Link href="/blog" className="text-primary-600 hover:text-primary-800 font-medium">
            ← Back to Blog
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Article JSON-LD Structured Data */}
      {blog && (
        <>
          <Script
            id="ld-article-blog"
            type="application/ld+json"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'Article',
                headline: blog.title,
                description: blog.excerpt || blog.content.slice(0, 160),
                image: blog.featuredImage || undefined,
                datePublished: blog.publishedAt,
                dateModified: blog.updatedAt,
                author: {
                  '@type': 'Person',
                  name: blog.user.name || 'Admin',
                  email: blog.user.email,
                },
                publisher: {
                  '@type': 'Organization',
                  name: 'RealEstate',
                  url: typeof window !== 'undefined' ? window.location.origin : '',
                },
                mainEntityOfPage: {
                  '@type': 'WebPage',
                  '@id': typeof window !== 'undefined' ? `${window.location.origin}/blog/${blog.slug}` : '',
                },
                keywords: blog.tags.join(', '),
              }),
            }}
          />
          <Script
            id="ld-breadcrumb-blog-detail"
            type="application/ld+json"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: typeof window !== 'undefined' ? `${window.location.origin}/` : '/' },
                  { '@type': 'ListItem', position: 2, name: 'Blog', item: typeof window !== 'undefined' ? `${window.location.origin}/blog` : '/blog' },
                  { '@type': 'ListItem', position: 3, name: blog.title, item: typeof window !== 'undefined' ? `${window.location.origin}/blog/${blog.slug}` : `/blog/${blog.slug}` },
                ],
              }),
            }}
          />
        </>
      )}

      {/* Header */}
      <HeaderNav />

      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-gray-600 hover:text-gray-900">Home</Link>
            <span className="text-gray-400">/</span>
            <Link href="/blog" className="text-gray-600 hover:text-gray-900">Blog</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">{blog.title}</span>
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <article className="bg-white rounded-lg shadow-md overflow-hidden">
          {/* Featured Image */}
          {blog.featuredImage && (
            <div className="h-64 md:h-96 bg-gray-200">
              <img 
                src={blog.featuredImage} 
                alt={blog.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Header */}
          <div className="p-8 border-b border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <Link 
                href="/blog" 
                className="flex items-center text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Blog
              </Link>
              <ShareButton 
                url={`/blog/${blog.slug}`}
                title={blog.title}
                description={blog.excerpt}
              />
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{blog.title}</h1>
            
            {blog.excerpt && (
              <p className="text-xl text-gray-600 mb-6">{blog.excerpt}</p>
            )}
            
            <div className="flex items-center justify-between text-sm text-gray-600">
              <div className="flex items-center space-x-6">
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>{new Date(blog.publishedAt).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center">
                  <User className="h-4 w-4 mr-2" />
                  <span>{blog.user.name || 'Admin'}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-2" />
                  <span>{Math.ceil(blog.content.length / 1000)} min read</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tags */}
          {blog.tags.length > 0 && (
            <div className="px-8 py-4 bg-gray-50 border-b border-gray-200">
              <div className="flex flex-wrap gap-2">
                {blog.tags.map((tag, index) => (
                  <span 
                    key={index}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-800"
                  >
                    <Tag className="h-3 w-3 mr-1" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Content */}
          <div className="p-8">
            <div className="prose max-w-none">
              <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                {blog.content}
              </div>
            </div>
          </div>

          {/* Author Info */}
          <div className="px-8 py-6 bg-gray-50 border-t border-gray-200">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="h-12 w-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <User className="h-6 w-6 text-primary-600" />
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-900">
                  {blog.user.name || 'Admin'}
                </p>
                <p className="text-sm text-gray-600">
                  {blog.user.email}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Published on {new Date(blog.publishedAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Home className="h-6 w-6 text-primary-400" />
                <span className="ml-2 text-lg font-bold">RealEstate</span>
              </div>
              <p className="text-gray-400">
                Your trusted partner in finding the perfect home. We connect you with the best properties in your area.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link href="/" className="text-gray-400 hover:text-white">Home</Link></li>
                <li><Link href="/properties" className="text-gray-400 hover:text-white">Properties</Link></li>
                <li><Link href="/announcements" className="text-gray-400 hover:text-white">Announcements</Link></li>
                <li><Link href="/about" className="text-gray-400 hover:text-white">About</Link></li>
                <li><Link href="/blog" className="text-gray-400 hover:text-white">Blog</Link></li>
                <li><Link href="/contact" className="text-gray-400 hover:text-white">Contact</Link></li>
                <li><Link href="/admin" className="text-gray-400 hover:text-white">Admin</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
              <div className="space-y-2 text-gray-400">
                <p>📧 info@realestate.com</p>
                <p>📞 (555) 123-4567</p>
                <p>📍 Storgatan 15, Geneva, Sweden</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 RealEstate. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
