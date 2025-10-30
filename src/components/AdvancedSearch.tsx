'use client'

import { useState } from 'react'
import { Search, Filter, MapPin, Home, DollarSign, Bed, Bath, Square } from 'lucide-react'

export interface SearchFilters {
  location: string
  propertyType: string
  minPrice: number
  maxPrice: number
  bedrooms: number
  bathrooms: number
  minArea: number
  maxArea: number
  features: string[]
  yearBuilt: number
  garage: boolean
  pool: boolean
  garden: boolean
  furnished: boolean
  petFriendly: boolean
}

interface AdvancedSearchProps {
  onSearch: (filters: SearchFilters) => void
  isLoading?: boolean
  initialFilters?: Partial<SearchFilters>
}

export default function AdvancedSearch({ onSearch, isLoading = false, initialFilters }: AdvancedSearchProps) {
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [filters, setFilters] = useState<SearchFilters>({
    location: initialFilters?.location || '',
    propertyType: initialFilters?.propertyType || '',
    minPrice: initialFilters?.minPrice || 0,
    maxPrice: initialFilters?.maxPrice || 0,
    bedrooms: initialFilters?.bedrooms || 0,
    bathrooms: initialFilters?.bathrooms || 0,
    minArea: initialFilters?.minArea || 0,
    maxArea: initialFilters?.maxArea || 0,
    features: initialFilters?.features || [],
    yearBuilt: initialFilters?.yearBuilt || 0,
    garage: initialFilters?.garage || false,
    pool: initialFilters?.pool || false,
    garden: initialFilters?.garden || false,
    furnished: initialFilters?.furnished || false,
    petFriendly: initialFilters?.petFriendly || false,
  })

  const [newFeature, setNewFeature] = useState('')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setFilters(prev => ({
      ...prev,
      [name]: type === 'number' ? Number(value) : type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }))
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(filters)
  }

  const addFeature = () => {
    if (newFeature.trim() && !filters.features.includes(newFeature.trim())) {
      setFilters(prev => ({
        ...prev,
        features: [...prev.features, newFeature.trim()]
      }))
      setNewFeature('')
    }
  }

  const removeFeature = (feature: string) => {
    setFilters(prev => ({
      ...prev,
      features: prev.features.filter(f => f !== feature)
    }))
  }

  const resetFilters = () => {
    setFilters({
      location: '',
      propertyType: '',
      minPrice: 0,
      maxPrice: 0,
      bedrooms: 0,
      bathrooms: 0,
      minArea: 0,
      maxArea: 0,
      features: [],
      yearBuilt: 0,
      garage: false,
      pool: false,
      garden: false,
      furnished: false,
      petFriendly: false,
    })
  }

  return (
    <div className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSearch} className="space-y-6">
          {/* Basic Search */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin className="inline-block h-4 w-4 mr-1" />
                Location
              </label>
              <input
                type="text"
                name="location"
                value={filters.location}
                onChange={handleInputChange}
                placeholder="Enter city or neighborhood"
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Home className="inline-block h-4 w-4 mr-1" />
                Property Type
              </label>
              <select
                name="propertyType"
                value={filters.propertyType}
                onChange={handleInputChange}
                className="input-field"
              >
                <option value="">All Types</option>
                <option value="HOUSE">House</option>
                <option value="APARTMENT">Apartment</option>
                <option value="CONDO">Condo</option>
                <option value="TOWNHOUSE">Townhouse</option>
                <option value="STUDIO">Studio</option>
                <option value="LOFT">Loft</option>
                <option value="VILLA">Villa</option>
                <option value="PENTHOUSE">Penthouse</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <DollarSign className="inline-block h-4 w-4 mr-1" />
                Price Range
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  name="minPrice"
                  value={filters.minPrice || ''}
                  onChange={handleInputChange}
                  placeholder="Min"
                  className="input-field"
                />
                <input
                  type="number"
                  name="maxPrice"
                  value={filters.maxPrice || ''}
                  onChange={handleInputChange}
                  placeholder="Max"
                  className="input-field"
                />
              </div>
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary w-full flex items-center justify-center"
              >
                <Search className="h-5 w-5 mr-2" />
                {isLoading ? 'Searching...' : 'Search'}
              </button>
            </div>
          </div>

          {/* Advanced Search Toggle */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="flex items-center text-primary-600 hover:text-primary-700 font-medium"
            >
              <Filter className="h-4 w-4 mr-1" />
              {showAdvanced ? 'Hide' : 'Show'} Advanced Filters
            </button>
          </div>

          {/* Advanced Search */}
          {showAdvanced && (
            <div className="border-t pt-6 space-y-6">
              {/* Property Details */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Property Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Bed className="inline-block h-4 w-4 mr-1" />
                      Bedrooms
                    </label>
                    <select
                      name="bedrooms"
                      value={filters.bedrooms}
                      onChange={handleInputChange}
                      className="input-field"
                    >
                      <option value={0}>Any</option>
                      <option value={1}>1+</option>
                      <option value={2}>2+</option>
                      <option value={3}>3+</option>
                      <option value={4}>4+</option>
                      <option value={5}>5+</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Bath className="inline-block h-4 w-4 mr-1" />
                      Bathrooms
                    </label>
                    <select
                      name="bathrooms"
                      value={filters.bathrooms}
                      onChange={handleInputChange}
                      className="input-field"
                    >
                      <option value={0}>Any</option>
                      <option value={1}>1+</option>
                      <option value={2}>2+</option>
                      <option value={3}>3+</option>
                      <option value={4}>4+</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Square className="inline-block h-4 w-4 mr-1" />
                      Area (sq ft)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        name="minArea"
                        value={filters.minArea || ''}
                        onChange={handleInputChange}
                        placeholder="Min"
                        className="input-field"
                      />
                      <input
                        type="number"
                        name="maxArea"
                        value={filters.maxArea || ''}
                        onChange={handleInputChange}
                        placeholder="Max"
                        className="input-field"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Year Built
                    </label>
                    <input
                      type="number"
                      name="yearBuilt"
                      value={filters.yearBuilt || ''}
                      onChange={handleInputChange}
                      placeholder="e.g., 2020"
                      className="input-field"
                      min="1800"
                      max={new Date().getFullYear()}
                    />
                  </div>
                </div>
              </div>

              {/* Features */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Features</h3>
                <div className="flex gap-2 mb-4">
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
                    className="btn-secondary"
                  >
                    Add
                  </button>
                </div>

                {filters.features.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {filters.features.map((feature, index) => (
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
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="garage"
                      checked={filters.garage}
                      onChange={handleInputChange}
                      className="mr-2"
                    />
                    Garage
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="pool"
                      checked={filters.pool}
                      onChange={handleInputChange}
                      className="mr-2"
                    />
                    Pool
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="garden"
                      checked={filters.garden}
                      onChange={handleInputChange}
                      className="mr-2"
                    />
                    Garden
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="furnished"
                      checked={filters.furnished}
                      onChange={handleInputChange}
                      className="mr-2"
                    />
                    Furnished
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="petFriendly"
                      checked={filters.petFriendly}
                      onChange={handleInputChange}
                      className="mr-2"
                    />
                    Pet Friendly
                  </label>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="btn-secondary"
                >
                  Reset Filters
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-primary flex items-center justify-center"
                >
                  <Search className="h-5 w-5 mr-2" />
                  {isLoading ? 'Searching...' : 'Search'}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  )
}
