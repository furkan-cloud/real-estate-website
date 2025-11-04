'use client'

import Link from 'next/link'
import type { Metadata } from 'next'
import HeaderNav from '@/components/HeaderNav'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Home, Plus, Edit, Trash2, Eye, LogOut, X, Bell, Settings } from 'lucide-react'
import PropertyForm, { PropertyFormData } from '@/components/PropertyForm'
import AnnouncementForm, { AnnouncementFormData } from '@/components/AnnouncementForm'
import BlogForm, { BlogFormData } from '@/components/BlogForm'

export const metadata: Metadata = {
  title: 'Admin Dashboard',
  description: 'Admin dashboard for managing properties, announcements, and blog posts.',
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
      'max-image-preview': 'none',
      'max-snippet': 0,
      'max-video-preview': 0,
    },
  },
}

interface Property {
  id: string
  title: string
  description?: string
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
  yearBuilt?: number
  parking?: number
  garage: boolean
  pool: boolean
  garden: boolean
  furnished: boolean
  petFriendly: boolean
  createdAt: string
  updatedAt: string
}

interface Announcement {
  id: string
  title: string
  content: string
  type: string
  isActive: boolean
  priority: number
  createdAt: string
  updatedAt: string
}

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
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'properties' | 'announcements' | 'blogs'>('properties')
  const [showAddForm, setShowAddForm] = useState(false)
  const [showAddAnnouncementForm, setShowAddAnnouncementForm] = useState(false)
  const [showAddBlogForm, setShowAddBlogForm] = useState(false)
  const [editingProperty, setEditingProperty] = useState<PropertyFormData | null>(null)
  const [editingAnnouncement, setEditingAnnouncement] = useState<AnnouncementFormData | null>(null)
  const [editingBlog, setEditingBlog] = useState<BlogFormData | null>(null)
  const [properties, setProperties] = useState<Property[]>([])
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [user, setUser] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [itemToDelete, setItemToDelete] = useState<{type: 'property' | 'announcement' | 'blog', id: string, name: string} | null>(null)
  const [stats, setStats] = useState({
    totalProperties: 0,
    availableProperties: 0,
    pendingProperties: 0,
    soldProperties: 0
  })
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/login')
      return
    }

    // Verify token and get user info
    fetch('/api/auth/verify', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    })
      .then(res => res.json())
      .then(data => {
        if (data.user) {
          setUser(data.user)
        } else {
          localStorage.removeItem('token')
          localStorage.removeItem('user')
          router.push('/login')
        }
      })
      .catch(() => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        router.push('/login')
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [router])

  useEffect(() => {
    if (user) {
      loadProperties()
      loadAnnouncements()
      loadBlogs()
    }
  }, [user])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    // Clear cookie
    document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'
    router.push('/login')
  }

  const loadProperties = async () => {
    try {
      const response = await fetch('/api/properties')
      const data = await response.json()
      if (response.ok) {
        setProperties(data.properties)
        
        // Calculate statistics
        const totalProperties = data.properties.length
        const availableProperties = data.properties.filter((p: Property) => p.status === 'AVAILABLE').length
        const pendingProperties = data.properties.filter((p: Property) => p.status === 'PENDING').length
        const soldProperties = data.properties.filter((p: Property) => p.status === 'SOLD').length
        
        setStats({
          totalProperties,
          availableProperties,
          pendingProperties,
          soldProperties
        })
      }
    } catch (error) {
      console.error('Error loading properties:', error)
    }
  }

  const loadAnnouncements = async () => {
    try {
      const response = await fetch('/api/announcements')
      const data = await response.json()
      if (response.ok) {
        setAnnouncements(data.announcements)
      }
    } catch (error) {
      console.error('Error loading announcements:', error)
    }
  }

  const loadBlogs = async () => {
    try {
      const response = await fetch('/api/blogs')
      const data = await response.json()
      if (response.ok) {
        setBlogs(data.blogs)
      }
    } catch (error) {
      console.error('Error loading blogs:', error)
    }
  }

  const handlePropertySubmit = async (data: PropertyFormData) => {
    try {
      const url = editingProperty ? `/api/properties/${editingProperty.id}` : '/api/properties'
      const method = editingProperty ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setShowAddForm(false)
        setEditingProperty(null)
        loadProperties()
      } else {
        const errorData = await response.json()
        console.error('Failed to save property:', errorData.error)
        alert(`Failed to save property: ${errorData.error}`)
      }
    } catch (error) {
      console.error('Error saving property:', error)
      alert('Error saving property. Please try again.')
    }
  }

  const handleAnnouncementSubmit = async (data: AnnouncementFormData) => {
    try {
      const url = editingAnnouncement ? `/api/announcements/${editingAnnouncement.id}` : '/api/announcements'
      const method = editingAnnouncement ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setEditingAnnouncement(null)
        loadAnnouncements()
      } else {
        const errorData = await response.json()
        console.error('Failed to save announcement:', errorData.error)
        alert(`Failed to save announcement: ${errorData.error}`)
      }
    } catch (error) {
      console.error('Error saving announcement:', error)
      alert('Error saving announcement. Please try again.')
    }
  }

  const handleBlogSubmit = async (data: BlogFormData) => {
    try {
      const url = editingBlog ? `/api/blogs/${editingBlog.slug}` : '/api/blogs'
      const method = editingBlog ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setEditingBlog(null)
        loadBlogs()
      } else {
        const errorData = await response.json()
        console.error('Failed to save blog:', errorData.error)
        alert(`Failed to save blog: ${errorData.error}`)
      }
    } catch (error) {
      console.error('Error saving blog:', error)
      alert('Error saving blog. Please try again.')
    }
  }

  const deleteProperty = async (id: string) => {
    const property = properties.find(p => p.id === id)
    if (property) {
      setItemToDelete({ type: 'property', id, name: property.title })
      setShowDeleteConfirm(true)
    }
  }

  const deleteAnnouncement = async (id: string) => {
    const announcement = announcements.find(a => a.id === id)
    if (announcement) {
      setItemToDelete({ type: 'announcement', id, name: announcement.title })
      setShowDeleteConfirm(true)
    }
  }

  const deleteBlog = async (slug: string) => {
    const blog = blogs.find(b => b.slug === slug)
    if (blog) {
      setItemToDelete({ type: 'blog', id: slug, name: blog.title })
      setShowDeleteConfirm(true)
    }
  }

  const confirmDelete = async () => {
    if (!itemToDelete) return

    try {
      const url = itemToDelete.type === 'property' 
        ? `/api/properties/${itemToDelete.id}` 
        : itemToDelete.type === 'announcement'
        ? `/api/announcements/${itemToDelete.id}`
        : `/api/blogs/${itemToDelete.id}`
      
      const response = await fetch(url, {
        method: 'DELETE',
      })

      if (response.ok) {
        if (itemToDelete.type === 'property') {
          loadProperties()
        } else if (itemToDelete.type === 'announcement') {
          loadAnnouncements()
        } else {
          loadBlogs()
        }
      } else {
        console.error(`Failed to delete ${itemToDelete.type}`)
        alert(`Failed to delete ${itemToDelete.type}. Please try again.`)
      }
    } catch (error) {
      console.error(`Error deleting ${itemToDelete.type}:`, error)
      alert(`Error deleting ${itemToDelete.type}. Please try again.`)
    } finally {
      setShowDeleteConfirm(false)
      setItemToDelete(null)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <HeaderNav />
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-gray-900">Admin Dashboard</h1>
          <div className="flex items-center space-x-4">
            <Link href="/" className="text-gray-700 hover:text-primary-600 font-medium">
              View Site
            </Link>
            <button 
              onClick={handleLogout}
              className="flex items-center text-gray-700 hover:text-red-600 font-medium"
            >
              <LogOut className="h-4 w-4 mr-1" />
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage your real estate listings and announcements</p>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('properties')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'properties'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Home className="inline-block h-4 w-4 mr-2" />
                Properties ({properties.length})
              </button>
              <button
                onClick={() => setActiveTab('announcements')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'announcements'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Bell className="inline-block h-4 w-4 mr-2" />
                Announcements ({announcements.length})
              </button>
              <button
                onClick={() => setActiveTab('blogs')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'blogs'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Settings className="inline-block h-4 w-4 mr-2" />
                Blog Posts ({blogs.length})
              </button>
            </nav>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card p-6">
            <div className="flex items-center">
              <div className="p-2 bg-primary-100 rounded-lg">
                <Home className="h-6 w-6 text-primary-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Properties</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalProperties}</p>
              </div>
            </div>
          </div>
          
          <div className="card p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Eye className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Available</p>
                <p className="text-2xl font-bold text-gray-900">{stats.availableProperties}</p>
              </div>
            </div>
          </div>
          
          <div className="card p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Edit className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-gray-900">{stats.pendingProperties}</p>
              </div>
            </div>
          </div>
          
          <div className="card p-6">
            <div className="flex items-center">
              <div className="p-2 bg-red-100 rounded-lg">
                <Trash2 className="h-6 w-6 text-red-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Sold</p>
                <p className="text-2xl font-bold text-gray-900">{stats.soldProperties}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          {activeTab === 'properties' ? (
            <button 
              onClick={() => setShowAddForm(true)}
              className="btn-primary flex items-center"
            >
              <Plus className="h-5 w-5 mr-2" />
              Add New Property
            </button>
          ) : activeTab === 'announcements' ? ( 
            <button 
              onClick={() => setShowAddAnnouncementForm(true)}
              className="btn-primary flex items-center"
            >
              <Plus className="h-5 w-5 mr-2" />
              Add New Property
            </button>
          ) : (
            <button 
              onClick={() => setShowAddBlogForm(true)}
              className="btn-primary flex items-center"
            >
              <Plus className="h-5 w-5 mr-2" />
              Add New Blog
            </button>
          )}
        </div>

        {/* Add Property Modal */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center p-6 border-b">
                <h2 className="text-2xl font-bold text-gray-900">Add New Property</h2>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <div className="p-6">
                <PropertyForm
                  onSubmit={handlePropertySubmit}
                  onCancel={() => setShowAddForm(false)}
                />
              </div>
            </div>
          </div>
        )}

        {/* Edit Property Modal */}
        {editingProperty && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center p-6 border-b">
                <h2 className="text-2xl font-bold text-gray-900">Edit Property</h2>
                <button
                  onClick={() => setEditingProperty(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <div className="p-6">
                <PropertyForm
                  initialData={editingProperty}
                  isEditing={true}
                  onSubmit={handlePropertySubmit}
                  onCancel={() => setEditingProperty(null)}
                />
              </div>
            </div>
          </div>
        )}

{showAddAnnouncementForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center p-6 border-b">
                <h2 className="text-2xl font-bold text-gray-900">
                  'Add New Announcement'
                </h2>
                <button
                  onClick={() => setEditingAnnouncement(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <div className="p-6">
                <AnnouncementForm
                  onSubmit={handleAnnouncementSubmit}
                  onCancel={() => setEditingAnnouncement(null)}
                />
              </div>
            </div>
          </div>
        )}

        {/* Add/Edit Announcement Modal */}
        {editingAnnouncement && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center p-6 border-b">
                <h2 className="text-2xl font-bold text-gray-900">
                  {editingAnnouncement.title ? 'Edit Announcement' : 'Add New Announcement'}
                </h2>
                <button
                  onClick={() => setEditingAnnouncement(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <div className="p-6">
                <AnnouncementForm
                  initialData={editingAnnouncement}
                  isEditing={!!editingAnnouncement.title}
                  onSubmit={handleAnnouncementSubmit}
                  onCancel={() => setEditingAnnouncement(null)}
                />
              </div>
            </div>
          </div>
        )}

        {/* Blog Form Modal */}
          {editingBlog && (
            <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
              <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-4xl shadow-lg rounded-md bg-white">
                <div className="p-6">
                  <BlogForm
                    initialData={editingBlog}
                    isEditing={!!editingBlog.title}
                    onSubmit={handleBlogSubmit}
                    onCancel={() => setEditingBlog(null)}
                  />
                </div>
              </div>
            </div>
          )}

        {showAddBlogForm && (

          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center p-6 border-b">
                <h2 className="text-2xl font-bold text-gray-900">Add New Blog</h2>
                <button
                  onClick={() => setShowAddBlogForm(false)}
                  className="text-gray-400 hover:text-gray-600" 
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <div className="p-6">
                <BlogForm
                  onSubmit={handleBlogSubmit}
                  onCancel={() => setShowAddBlogForm(false)}
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab Content */}
        {activeTab === 'properties' && (
          <div className="card">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Properties Management</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Property
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Price
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date Added
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Last Updated
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {properties.map((property) => (
                    <tr key={property.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="h-12 w-12 bg-gray-200 rounded-lg mr-4"></div>
                          <div>
                            <div className="text-sm font-medium text-gray-900">{property.title}</div>
                            <div className="text-sm text-gray-500">{property.address}, {property.city}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{property.propertyType}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${property.price.toLocaleString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          property.status === 'AVAILABLE' ? 'bg-green-100 text-green-800' :
                          property.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                          property.status === 'SOLD' ? 'bg-red-100 text-red-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {property.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(property.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(property.updatedAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <button 
                            onClick={() => setEditingProperty({
                              id: property.id,
                              title: property.title,
                              description: property.description || '',
                              price: property.price,
                              bedrooms: property.bedrooms,
                              bathrooms: property.bathrooms,
                              area: property.area,
                              propertyType: property.propertyType as any,
                              status: property.status as any,
                              address: property.address,
                              city: property.city,
                              state: property.state,
                              zipCode: property.zipCode,
                              country: property.country,
                              images: property.images,
                              features: property.features,
                              yearBuilt: property.yearBuilt,
                              parking: property.parking || 0,
                              garage: property.garage,
                              pool: property.pool,
                              garden: property.garden,
                              furnished: property.furnished,
                              petFriendly: property.petFriendly,
                            })}
                            className="text-primary-600 hover:text-primary-900"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => deleteProperty(property.id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'announcements' && (
          <div className="card">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Announcements Management</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Title
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Priority
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date Created
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Last Updated
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {announcements.map((announcement) => (
                    <tr key={announcement.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{announcement.title}</div>
                        <div className="text-sm text-gray-500 truncate max-w-xs">{announcement.content}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{announcement.type}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{announcement.priority}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          announcement.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {announcement.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(announcement.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(announcement.updatedAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <button 
                            onClick={() => setEditingAnnouncement({
                              id: announcement.id,
                              title: announcement.title,
                              content: announcement.content,
                              type: announcement.type as any,
                              isActive: announcement.isActive,
                              priority: announcement.priority,
                              startDate: '',
                              endDate: '',
                            })}
                            className="text-primary-600 hover:text-primary-900"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => deleteAnnouncement(announcement.id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'blogs' && (
          <div className="card">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium text-gray-900">Blog Posts</h3>
                <button
                  onClick={() => setShowAddBlogForm(true)}
                  className="btn-primary flex items-center"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Blog Post
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Title
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Tags
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Created
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Last Updated
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {blogs.map((blog) => (
                    <tr key={blog.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{blog.title}</div>
                        <div className="text-sm text-gray-500 truncate max-w-xs">{blog.excerpt}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          blog.isPublished ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {blog.isPublished ? 'Published' : 'Draft'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex flex-wrap gap-1">
                          {blog.tags.slice(0, 2).map((tag, index) => (
                            <span key={index} className="inline-flex px-2 py-1 text-xs font-medium bg-primary-100 text-primary-800 rounded-full">
                              {tag}
                            </span>
                          ))}
                          {blog.tags.length > 2 && (
                            <span className="text-xs text-gray-500">+{blog.tags.length - 2}</span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(blog.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(blog.updatedAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <button 
                            onClick={() => setEditingBlog({
                              id: blog.id,
                              title: blog.title,
                              slug: blog.slug,
                              excerpt: blog.excerpt,
                              content: blog.content,
                              featuredImage: blog.featuredImage,
                              tags: blog.tags,
                              isPublished: blog.isPublished,
                              publishedAt: blog.publishedAt,
                            })}
                            className="text-primary-600 hover:text-primary-900"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => deleteBlog(blog.slug)}
                            className="text-red-600 hover:text-red-900"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Confirmation Modal */}
      {showDeleteConfirm && itemToDelete && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3 text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
                <Trash2 className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mt-4">Confirm Delete</h3>
              <div className="mt-2 px-7 py-3">
                <p className="text-sm text-gray-500">
                  Are you sure you want to delete "{itemToDelete.name}"? This action cannot be undone.
                </p>
              </div>
              <div className="items-center px-4 py-3">
                <button
                  onClick={confirmDelete}
                  className="px-4 py-2 bg-red-600 text-white text-base font-medium rounded-md w-24 mr-2 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-300"
                >
                  Delete
                </button>
                <button
                  onClick={() => {
                    setShowDeleteConfirm(false)
                    setItemToDelete(null)
                  }}
                  className="px-4 py-2 bg-gray-300 text-gray-800 text-base font-medium rounded-md w-24 hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
