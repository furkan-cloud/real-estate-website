"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Home,
  Search,
  MapPin,
  Bed,
  Bath,
  Square,
  DollarSign,
  Calendar,
} from "lucide-react";
import AdvancedSearch, { SearchFilters } from "@/components/AdvancedSearch";

interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  propertyType: string;
  status: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  images: string[];
  features: string[];
  yearBuilt?: number;
  garage: boolean;
  pool: boolean;
  garden: boolean;
  furnished: boolean;
  petFriendly: boolean;
  createdAt: string;
}

export default function PropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchPerformed, setSearchPerformed] = useState(false);
  const [sortBy, setSortBy] = useState<string>("newest");
  const [initialFilters, setInitialFilters] = useState<Partial<SearchFilters>>({});
  const searchParams = useSearchParams();

  const handleSearch = async (filters: SearchFilters) => {
    setIsLoading(true);
    setSearchPerformed(true);

    try {
      const queryParams = new URLSearchParams();

      // Add filters to query params
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== "" && value !== 0 && value !== false) {
          if (Array.isArray(value)) {
            queryParams.append(key, value.join(","));
          } else {
            queryParams.append(key, value.toString());
          }
        }
      });

      const response = await fetch(`/api/properties/search?${queryParams}`);
      const data = await response.json();

      if (response.ok) {
        setProperties(data.properties);
      } else {
        console.error("Search error:", data.error);
      }
    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSort = (sortOption: string) => {
    setSortBy(sortOption);
    const sortedProperties = [...properties].sort((a, b) => {
      switch (sortOption) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "newest":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case "oldest":
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case "area-large":
          return b.area - a.area;
        case "area-small":
          return a.area - b.area;
        default:
          return 0;
      }
    });
    setProperties(sortedProperties);
  };

  // Load initial properties or search from URL params
  useEffect(() => {
    const loadProperties = async () => {
      setIsLoading(true);
      try {
        // Check if there are search parameters in URL
        const hasSearchParams = searchParams.toString().length > 0;

        if (hasSearchParams) {
          // Parse URL parameters and convert to SearchFilters format
          const urlFilters: SearchFilters = {
            location: searchParams.get('location') || '',
            propertyType: searchParams.get('propertyType') || '',
            minPrice: parseInt(searchParams.get('minPrice') || '0'),
            maxPrice: parseInt(searchParams.get('maxPrice') || '0'),
            bedrooms: parseInt(searchParams.get('bedrooms') || '0'),
            bathrooms: parseInt(searchParams.get('bathrooms') || '0'),
            minArea: parseInt(searchParams.get('minArea') || '0'),
            maxArea: parseInt(searchParams.get('maxArea') || '0'),
            features: searchParams.get('features')?.split(',') || [],
            yearBuilt: parseInt(searchParams.get('yearBuilt') || '0'),
            garage: searchParams.get('garage') === 'true',
            pool: searchParams.get('pool') === 'true',
            garden: searchParams.get('garden') === 'true',
            furnished: searchParams.get('furnished') === 'true',
            petFriendly: searchParams.get('petFriendly') === 'true',
          };

          // Perform search with URL parameters
          const queryParams = new URLSearchParams();
          Object.entries(urlFilters).forEach(([key, value]) => {
            if (value !== "" && value !== 0 && value !== false) {
              if (Array.isArray(value)) {
                queryParams.append(key, value.join(","));
              } else {
                queryParams.append(key, value.toString());
              }
            }
          });

          const response = await fetch(`/api/properties/search?${queryParams}`);
          const data = await response.json();

          if (response.ok) {
            setProperties(data.properties);
            setSearchPerformed(true);
            setInitialFilters(urlFilters);
          } else {
            console.error("Search error:", data.error);
          }
        } else {
          // Load all properties
          const response = await fetch("/api/properties");
          const data = await response.json();

          if (response.ok) {
            setProperties(data.properties);
            setSearchPerformed(false);
          }
        }
      } catch (error) {
        console.error("Error loading properties:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadProperties();
  }, [searchParams]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "available":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "sold":
        return "bg-red-100 text-red-800";
      case "rented":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Home className="h-8 w-8 text-primary-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">
                RealEstate
              </span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link
                href="/"
                className="text-gray-700 hover:text-primary-600 font-medium"
              >
                Home
              </Link>
              <Link href="/properties" className="text-primary-600 font-medium">
                Properties
              </Link>
              <Link
                href="/contact"
                className="text-gray-700 hover:text-primary-600 font-medium"
              >
                Contact
              </Link>
              <Link
                href="/admin"
                className="text-gray-700 hover:text-primary-600 font-medium"
              >
                Admin
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Advanced Search */}
      <AdvancedSearch onSearch={handleSearch} isLoading={isLoading} initialFilters={initialFilters} />

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">
            {searchPerformed ? "Search Results" : "All Properties"}
          </h1>
          <div className="flex items-center space-x-4">
            <p className="text-gray-600">
              {properties.length}{" "}
              {properties.length === 1 ? "property" : "properties"} found
            </p>
            <div className="flex items-center space-x-2">
              <label htmlFor="sort" className="text-sm font-medium text-gray-700">
                Sort by:
              </label>
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => handleSort(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="area-large">Area: Large to Small</option>
                <option value="area-small">Area: Small to Large</option>
              </select>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            <span className="ml-3 text-gray-600">Loading properties...</span>
          </div>
        ) : properties.length === 0 ? (
          <div className="text-center py-12">
            <Search className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">
              No properties found
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchPerformed
                ? "Try adjusting your search criteria"
                : "No properties are currently available"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => (
              <div
                key={property.id}
                className="card hover:shadow-lg transition-shadow duration-200"
              >
                {/* Property Image */}
                <div className="h-48 bg-gray-200 relative overflow-hidden">
                  {property.images.length > 0 ? (
                    <img
                      src={property.images[0]}
                      alt={property.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <Home className="h-12 w-12" />
                    </div>
                  )}
                  <div className="absolute top-4 right-4">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                        property.status
                      )}`}
                    >
                      {property.status}
                    </span>
                  </div>
                </div>

                {/* Property Details */}
                <div className="p-6">
                  <Link 
                    href={`/properties/${property.id}`}
                    className="text-xl font-semibold text-gray-900 mb-2 hover:text-primary-600 hover:underline transition-colors duration-200 block"
                  >
                    {property.title}
                  </Link>
                  <div className="flex items-center text-gray-600 mb-3">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="text-sm">
                      {property.address}, {property.city}, {property.state}
                    </span>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {property.description}
                  </p>

                  {/* Property Stats */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Bed className="h-4 w-4 mr-1" />
                        <span>{property.bedrooms}</span>
                      </div>
                      <div className="flex items-center">
                        <Bath className="h-4 w-4 mr-1" />
                        <span>{property.bathrooms}</span>
                      </div>
                      {property.area > 0 && (
                        <div className="flex items-center">
                          <Square className="h-4 w-4 mr-1" />
                          <span>{property.area.toLocaleString()} sq ft</span>
                        </div>
                      )}
                    </div>
                    {property.yearBuilt && (
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>{property.yearBuilt}</span>
                      </div>
                    )}
                  </div>

                  {/* Features */}
                  {property.features.length > 0 && (
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-1">
                        {property.features.slice(0, 3).map((feature, index) => (
                          <span
                            key={index}
                            className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded"
                          >
                            {feature}
                          </span>
                        ))}
                        {property.features.length > 3 && (
                          <span className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded">
                            +{property.features.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Price and Action */}
                  <div className="flex justify-between items-center">
                    <div className="text-2xl font-bold text-primary-600">
                      {formatPrice(property.price)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Home className="h-6 w-6 text-primary-400" />
                <span className="ml-2 text-lg font-bold">RealEstate</span>
              </div>
              <p className="text-gray-400">
                Your trusted partner in finding the perfect home. We connect you
                with the best properties in your area.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/" className="text-gray-400 hover:text-white">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/properties"
                    className="text-gray-400 hover:text-white"
                  >
                    Properties
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-gray-400 hover:text-white"
                  >
                    Contact
                  </Link>
                </li>
                <li>
                  <Link
                    href="/admin"
                    className="text-gray-400 hover:text-white"
                  >
                    Admin
                  </Link>
                </li>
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
  );
}
