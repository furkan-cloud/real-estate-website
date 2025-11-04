'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Home, Menu, X } from 'lucide-react'

interface NavLink {
  href: string
  label: string
}

const NAV_LINKS: NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/properties', label: 'Properties' },
  { href: '/announcements', label: 'Announcements' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
  { href: '/admin', label: 'Admin' },
]

export default function HeaderNav() {
  const pathname = usePathname()
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname?.startsWith(href + '/')
  }

  return (
    <header className="bg-white shadow-sm border-b">
      {/* Skip to content for accessibility/SEO */}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 bg-white text-primary-700 px-3 py-2 rounded shadow">
        Skip to main content
      </a>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center" aria-label="RealEstate home" title="RealEstate home" rel="home">
              <Home className="h-8 w-8 text-primary-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">RealEstate</span>
            </Link>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex space-x-8" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={
                    active
                      ? 'text-primary-600 font-medium'
                      : 'text-gray-700 hover:text-primary-600 font-medium'
                  }
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileOpen}
            aria-controls="mobile-primary-nav"
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-primary-600 focus:outline-none"
            onClick={() => setIsMobileOpen((v) => !v)}
          >
            {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile overlay and animated panel */}
      {isMobileOpen && (
        <>
          {/* Backdrop */}
          <button
            aria-label="Close navigation menu"
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm md:hidden"
            onClick={() => setIsMobileOpen(false)}
          />

          {/* Slide-down panel */}
          <div className="fixed top-16 left-0 right-0 z-50 md:hidden" id="mobile-primary-nav">
            <div
              className="mx-4 rounded-lg border bg-white shadow-lg overflow-hidden transform transition-transform duration-200 ease-out translate-y-0"
            >
              <nav className="px-4 py-3 space-y-1" aria-label="Primary mobile">
                {NAV_LINKS.map((link) => {
                  const active = isActive(link.href)
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={active ? 'page' : undefined}
                      className={
                        'block px-2 py-2 rounded ' +
                        (active
                          ? 'text-primary-700 bg-primary-50 font-medium'
                          : 'text-gray-700 hover:bg-gray-50 hover:text-primary-600 font-medium')
                      }
                      onClick={() => setIsMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                  )
                })}
              </nav>
            </div>
          </div>
        </>
      )}
    </header>
  )
}


