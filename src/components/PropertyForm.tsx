'use client'

import { useState } from 'react'
import { PropertyType, PropertyStatus } from '@prisma/client'
import ImageUpload from '@/components/ImageUpload'

interface PropertyFormProps {
  onSubmit: (data: PropertyFormData) => void
  onCancel?: () => void
  initialData?: Partial<PropertyFormData>
  isEditing?: boolean
}

export interface PropertyFormData {
  id?: string
  title: string
  description: string
  price: number
  bedrooms: number
  bathrooms: number
  area: number
  propertyType: PropertyType
  status: PropertyStatus
  address: string
  city: string
  state: string
  zipCode: string
  country: string
  latitude?: number
  longitude?: number
  images: string[]
  features: string[]
  yearBuilt?: number
  parking: number
  garage: boolean
  pool: boolean
  garden: boolean
  furnished: boolean
  petFriendly: boolean
}

export default function PropertyForm({ onSubmit, onCancel, initialData, isEditing = false }: PropertyFormProps) {
  const [formData, setFormData] = useState<PropertyFormData>({
    title: initialData?.title || '',
    description: initialData?.description || '',
    price: initialData?.price || 0,
    bedrooms: initialData?.bedrooms || 1,
    bathrooms: initialData?.bathrooms || 1,
    area: initialData?.area || 0,
    propertyType: initialData?.propertyType || PropertyType.HOUSE,
    status: initialData?.status || PropertyStatus.AVAILABLE,
    address: initialData?.address || '',
    city: initialData?.city || '',
    state: initialData?.state || '',
    zipCode: initialData?.zipCode || '',
    country: initialData?.country || 'US',
    latitude: initialData?.latitude,
    longitude: initialData?.longitude,
    images: initialData?.images || [],
    features: initialData?.features || [],
    yearBuilt: initialData?.yearBuilt,
    parking: initialData?.parking || 0,
    garage: initialData?.garage || false,
    pool: initialData?.pool || false,
    garden: initialData?.garden || false,
    furnished: initialData?.furnished || false,
    petFriendly: initialData?.petFriendly || false,
  })

  const [newFeature, setNewFeature] = useState('')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? Number(value) : type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const addFeature = () => {
    if (newFeature.trim() && !formData.features.includes(newFeature.trim())) {
      setFormData(prev => ({
        ...prev,
        features: [...prev.features, newFeature.trim()]
      }))
      setNewFeature('')
    }
  }

  const removeFeature = (feature: string) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.filter(f => f !== feature)
    }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Basic Information */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Basic Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Property Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className="input-field"
              required
            />
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={4}
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Price *
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              className="input-field"
              required
              min="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Property Type *
            </label>
            <select
              name="propertyType"
              value={formData.propertyType}
              onChange={handleInputChange}
              className="input-field"
              required
            >
              {Object.values(PropertyType).map(type => (
                <option key={type} value={type}>
                  {type.charAt(0) + type.slice(1).toLowerCase()}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Bedrooms *
            </label>
            <input
              type="number"
              name="bedrooms"
              value={formData.bedrooms}
              onChange={handleInputChange}
              className="input-field"
              required
              min="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Bathrooms *
            </label>
            <input
              type="number"
              name="bathrooms"
              value={formData.bathrooms}
              onChange={handleInputChange}
              className="input-field"
              required
              min="0"
              step="0.5"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Area (sq ft)
            </label>
            <input
              type="number"
              name="area"
              value={formData.area}
              onChange={handleInputChange}
              className="input-field"
              min="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Year Built
            </label>
            <input
              type="number"
              name="yearBuilt"
              value={formData.yearBuilt || ''}
              onChange={handleInputChange}
              className="input-field"
              min="1800"
              max={new Date().getFullYear()}
            />
          </div>
        </div>
      </div>

      {/* Location */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Location</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Address *
            </label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              City *
            </label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              State *
            </label>
            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleInputChange}
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ZIP Code *
            </label>
            <input
              type="text"
              name="zipCode"
              value={formData.zipCode}
              onChange={handleInputChange}
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Country
            </label>
            <input
              type="text"
              name="country"
              value={formData.country}
              onChange={handleInputChange}
              className="input-field"
            />
          </div>
        </div>
      </div>

      {/* Images */}
      <div className="card p-6">
        <ImageUpload
          images={formData.images}
          onImagesChange={(images) => setFormData(prev => ({ ...prev, images }))}
          maxImages={10}
        />
      </div>

      {/* Features */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Features</h2>
        
        <div className="space-y-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={newFeature}
              onChange={(e) => setNewFeature(e.target.value)}
              placeholder="Add a feature (e.g., Fireplace, Hardwood Floors)"
              className="input-field flex-1"
            />
            <button
              type="button"
              onClick={addFeature}
              className="btn-primary"
            >
              Add
            </button>
          </div>

          {formData.features.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {formData.features.map((feature, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary-100 text-primary-800"
                >
                  {feature}
                  <button
                    type="button"
                    onClick={() => removeFeature(feature)}
                    className="ml-2 text-primary-600 hover:text-primary-800"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Amenities */}
        <div className="mt-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Amenities</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                name="garage"
                checked={formData.garage}
                onChange={handleInputChange}
                className="mr-2"
              />
              Garage
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                name="pool"
                checked={formData.pool}
                onChange={handleInputChange}
                className="mr-2"
              />
              Pool
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                name="garden"
                checked={formData.garden}
                onChange={handleInputChange}
                className="mr-2"
              />
              Garden
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                name="furnished"
                checked={formData.furnished}
                onChange={handleInputChange}
                className="mr-2"
              />
              Furnished
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                name="petFriendly"
                checked={formData.petFriendly}
                onChange={handleInputChange}
                className="mr-2"
              />
              Pet Friendly
            </label>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Parking Spaces
              </label>
              <input
                type="number"
                name="parking"
                value={formData.parking}
                onChange={handleInputChange}
                className="input-field"
                min="0"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Status */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Status</h2>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Property Status *
          </label>
          <select
            name="status"
            value={formData.status}
            onChange={handleInputChange}
            className="input-field"
            required
          >
            {Object.values(PropertyStatus).map(status => (
              <option key={status} value={status}>
                {status.charAt(0) + status.slice(1).toLowerCase()}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-end space-x-4">
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn-primary">
          {isEditing ? 'Update Property' : 'Create Property'}
        </button>
      </div>
    </form>
  )
}
