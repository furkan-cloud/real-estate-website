'use client'

import Link from 'next/link'
import HeaderNav from '@/components/HeaderNav'
import { useState, useEffect } from 'react'
import Script from 'next/script'
import { Home, ArrowLeft, ChevronLeft, ChevronRight, MapPin, Calendar, User, Phone, Mail, Bed, Bath, Square, Car, Waves, TreePine, Home as HomeIcon, PawPrint } from 'lucide-react'
import ShareButton from '@/components/ShareButton'

interface Property {
  id: string
  title: string
  description: string
  price: number
  bedrooms: number
  bathrooms: number
  area: number
  propertyType: string
  status: string
  address: string
  city: string
  state: string
  zipCode: string
  country: string
  images: string[]
  features: string[]
  yearBuilt: number
  parking: number
  garage: boolean
  pool: boolean
  garden: boolean
  furnished: boolean
  petFriendly: boolean
  createdAt: string
  updatedAt: string
  user: {
    id: string
    name: string
    email: string
  }
}

interface PropertyPageProps {
  params: {
    id: string
  }
}

export default function PropertyDetailPage({ params }: PropertyPageProps) {
  const [property, setProperty] = useState<Property | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const response = await fetch(`/api/properties/${params.id}`)
        const data = await response.json()
        if (response.ok) {
          setProperty(data)
        }
      } catch (error) {
        console.error('Error fetching property:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchProperty()
  }, [params.id])

  const nextImage = () => {
    if (property?.images && property.images.length > 0) {
      setCurrentImageIndex((prev) => (prev + 1) % property.images.length)
    }
  }

  const prevImage = () => {
    if (property?.images && property.images.length > 0) {
      setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'AVAILABLE':
        return 'bg-green-100 text-green-800'
      case 'SOLD':
        return 'bg-red-100 text-red-800'
      case 'RENTED':
        return 'bg-blue-100 text-blue-800'
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <HomeIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Property Not Found</h3>
          <p className="text-gray-600 mb-4">The property you're looking for doesn't exist.</p>
          <Link href="/properties" className="text-primary-600 hover:text-primary-800 font-medium">
            ← Back to Properties
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* RealEstateListing JSON-LD Structured Data */}
      {property && (
        <>
          <Script
            id="ld-realestate-property"
            type="application/ld+json"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'RealEstateListing',
                name: property.title,
                description: property.description,
                image: property.images && property.images.length > 0 ? property.images : undefined,
                address: {
                  '@type': 'PostalAddress',
                  streetAddress: property.address,
                  addressLocality: property.city,
                  addressRegion: property.state,
                  postalCode: property.zipCode,
                  addressCountry: property.country,
                },
                price: property.price,
                priceCurrency: 'USD',
                numberOfRooms: property.bedrooms,
                numberOfBathroomsTotal: property.bathrooms,
                floorSize: {
                  '@type': 'QuantitativeValue',
                  value: property.area,
                  unitCode: 'SQM',
                },
                yearBuilt: property.yearBuilt,
                amenityFeature: [
                  ...(property.garage ? [{ '@type': 'LocationFeatureSpecification', name: 'Garage', value: true }] : []),
                  ...(property.pool ? [{ '@type': 'LocationFeatureSpecification', name: 'Pool', value: true }] : []),
                  ...(property.garden ? [{ '@type': 'LocationFeatureSpecification', name: 'Garden', value: true }] : []),
                  ...(property.furnished ? [{ '@type': 'LocationFeatureSpecification', name: 'Furnished', value: true }] : []),
                  ...(property.petFriendly ? [{ '@type': 'LocationFeatureSpecification', name: 'Pet Friendly', value: true }] : []),
                ],
                url: typeof window !== 'undefined' ? `${window.location.origin}/properties/${property.id}` : '',
                datePosted: property.createdAt,
              }),
            }}
          />
          <Script
            id="ld-breadcrumb-property-detail"
            type="application/ld+json"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: typeof window !== 'undefined' ? `${window.location.origin}/` : '/' },
                  { '@type': 'ListItem', position: 2, name: 'Properties', item: typeof window !== 'undefined' ? `${window.location.origin}/properties` : '/properties' },
                  { '@type': 'ListItem', position: 3, name: property.title, item: typeof window !== 'undefined' ? `${window.location.origin}/properties/${property.id}` : `/properties/${property.id}` },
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
            <Link href="/properties" className="text-gray-600 hover:text-gray-900">Properties</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">{property.title}</span>
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Slider */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
              <div className="relative">
                {property.images && property.images.length > 0 ? (
                  <>
                    <img 
                      src={property.images[currentImageIndex]} 
                      alt={property.title}
                      className="w-full h-96 object-cover"
                    />
                    {property.images.length > 1 && (
                      <>
                        <button
                          onClick={prevImage}
                          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50"
                        >
                          <ChevronLeft className="h-6 w-6 text-gray-600" />
                        </button>
                        <button
                          onClick={nextImage}
                          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50"
                        >
                          <ChevronRight className="h-6 w-6 text-gray-600" />
                        </button>
                      </>
                    )}
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
                      {currentImageIndex + 1} / {property.images.length}
                    </div>
                  </>
                ) : (
                  <div className="w-full h-96 bg-gray-200 flex items-center justify-center">
                    <span className="text-gray-500">No Image Available</span>
                  </div>
                )}
              </div>
              
              {/* Thumbnail Gallery */}
              {property.images && property.images.length > 1 && (
                <div className="p-4 border-t">
                  <div className="flex space-x-2 overflow-x-auto">
                    {property.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                          index === currentImageIndex ? 'border-primary-600' : 'border-gray-200'
                        }`}
                      >
                        <img 
                          src={image} 
                          alt={`${property.title} ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Property Details */}
            <div className="bg-white rounded-lg shadow-md p-8 mb-8">
              <div className="flex items-center justify-between mb-6">
                <Link 
                  href="/properties" 
                  className="flex items-center text-gray-600 hover:text-gray-900"
                >
                  <ArrowLeft className="h-5 w-5 mr-2" />
                  Back to Properties
                </Link>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(property.status)}`}>
                  {property.status}
                </span>
              </div>
              
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{property.title}</h1>
              
              <div className="flex items-center text-gray-600 mb-6">
                <MapPin className="h-5 w-5 mr-2" />
                <span>{property.address}, {property.city}, {property.state} {property.zipCode}</span>
              </div>

              <div className="text-4xl font-bold text-primary-600 mb-8">
                ${property.price.toLocaleString()}
              </div>

              {/* Property Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Bed className="h-6 w-6 text-gray-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{property.bedrooms}</div>
                  <div className="text-sm text-gray-600">Bedrooms</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Bath className="h-6 w-6 text-gray-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{property.bathrooms}</div>
                  <div className="text-sm text-gray-600">Bathrooms</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Square className="h-6 w-6 text-gray-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{property.area}</div>
                  <div className="text-sm text-gray-600">Sq Ft</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Car className="h-6 w-6 text-gray-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{property.parking}</div>
                  <div className="text-sm text-gray-600">Parking</div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Description</h3>
                <p className="text-gray-700 leading-relaxed">{property.description}</p>
              </div>

              {/* Features */}
              {property.features && property.features.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Features</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {property.features.map((feature, index) => (
                      <div key={index} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Amenities */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className={`flex items-center p-3 rounded-lg ${property.garage ? 'bg-green-50 text-green-800' : 'bg-gray-50 text-gray-600'}`}>
                    <Car className="h-5 w-5 mr-2" />
                    Garage
                  </div>
                  <div className={`flex items-center p-3 rounded-lg ${property.pool ? 'bg-green-50 text-green-800' : 'bg-gray-50 text-gray-600'}`}>
                    <Waves className="h-5 w-5 mr-2" />
                    Pool
                  </div>
                  <div className={`flex items-center p-3 rounded-lg ${property.garden ? 'bg-green-50 text-green-800' : 'bg-gray-50 text-gray-600'}`}>
                    <TreePine className="h-5 w-5 mr-2" />
                    Garden
                  </div>
                  <div className={`flex items-center p-3 rounded-lg ${property.furnished ? 'bg-green-50 text-green-800' : 'bg-gray-50 text-gray-600'}`}>
                    <HomeIcon className="h-5 w-5 mr-2" />
                    Furnished
                  </div>
                  <div className={`flex items-center p-3 rounded-lg ${property.petFriendly ? 'bg-green-50 text-green-800' : 'bg-gray-50 text-gray-600'}`}>
                    <PawPrint className="h-5 w-5 mr-2" />
                    Pet Friendly
                  </div>
                </div>
              </div>

              {/* Property Info */}
              <div className="border-t pt-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Property Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Property Type:</span>
                    <span className="font-medium">{property.propertyType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Year Built:</span>
                    <span className="font-medium">{property.yearBuilt || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Listed:</span>
                    <span className="font-medium">{new Date(property.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Last Updated:</span>
                    <span className="font-medium">{new Date(property.updatedAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Contact Agent */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Contact Agent</h3>
              <div className="flex items-center mb-4">
                <div className="h-12 w-12 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                  <User className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{property.user.name || 'Agent'}</p>
                  <p className="text-sm text-gray-600">{property.user.email}</p>
                </div>
              </div>
              <div className="space-y-3">
                <button className="w-full bg-primary-600 text-white py-3 px-4 rounded-lg hover:bg-primary-700 flex items-center justify-center">
                  <Phone className="h-5 w-5 mr-2" />
                  Call Agent
                </button>
                <button className="w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-50 flex items-center justify-center">
                  <Mail className="h-5 w-5 mr-2" />
                  Send Message
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-200">
                  Save to Favorites
                </button>
                <ShareButton 
                  url={`/properties/${property.id}`}
                  title={property.title}
                  description={property.description}
                  className="w-full"
                />
                <button className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-200">
                  Print Details
                </button>
                <button className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-200">
                  Schedule Tour
                </button>
              </div>
            </div>
          </div>
        </div>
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
                <li><Link href="/contact" className="text-gray-400 hover:text-white">Contact</Link></li>
                <li><Link href="/admin" className="text-gray-400 hover:text-white">Admin</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
              <div className="space-y-2 text-gray-400">
                <p>📧 info@realestate.com</p>
                <p>📞 (555) 123-4567</p>
                <p>📍 123 Real Estate Ave, City, State</p>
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
