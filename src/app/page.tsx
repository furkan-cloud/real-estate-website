"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import {
  Home,
  Search,
  Phone,
  User,
  ChevronLeft,
  ChevronRight,
  Bell,
  Calendar,
} from "lucide-react";
import HeaderNav from "@/components/HeaderNav";
import AdvancedSearch, { SearchFilters } from "@/components/AdvancedSearch";

interface Property {
  id: string;
  title: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  propertyType: string;
  status: string;
  address: string;
  city: string;
  images: string[];
  createdAt: string;
}

interface Announcement {
  id: string;
  title: string;
  content: string;
  type: string;
  priority: number;
  createdAt: string;
}

export default function HomePage() {
  const router = useRouter();
  const [properties, setProperties] = useState<Property[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch latest 5 properties
        const propertiesResponse = await fetch("/api/properties?limit=5");
        const propertiesData = await propertiesResponse.json();
        if (propertiesResponse.ok) {
          setProperties(propertiesData.properties);
        }

        // Fetch latest announcements
        const announcementsResponse = await fetch("/api/announcements?limit=3");
        const announcementsData = await announcementsResponse.json();
        if (announcementsResponse.ok) {
          setAnnouncements(announcementsData.announcements);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleSearch = (filters: SearchFilters) => {
    // Build query string from filters
    const queryParams = new URLSearchParams();

    Object.entries(filters).forEach(([key, value]) => {
      if (value !== "" && value !== 0 && value !== false) {
        if (Array.isArray(value)) {
          queryParams.append(key, value.join(","));
        } else {
          queryParams.append(key, String(value));
        }
      }
    });

    // Navigate to properties page with search filters
    router.push(`/properties?${queryParams.toString()}`);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % properties.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + properties.length) % properties.length
    );
  };
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <HeaderNav />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Find Your Dream Home
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Discover the perfect property with our comprehensive listings
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="btn-secondary bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-800"
              >
                <Phone className="inline-block mr-2 h-5 w-5" />
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Search Filters */}
      <div className="-mt-8 relative z-10">
        <AdvancedSearch onSearch={handleSearch} />
      </div>

      {/* Latest Properties Slider */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              Latest Properties
            </h2>
            <Link
              href="/properties"
              className="text-primary-600 hover:text-primary-800 font-medium"
            >
              View All Properties →
            </Link>
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          ) : properties.length > 0 ? (
            <div className="relative">
              <div className="overflow-hidden rounded-lg">
                <div
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                  {properties.map((property) => (
                    <div key={property.id} className="w-full flex-shrink-0">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                        <div className="relative">
                          {property.images && property.images.length > 0 ? (
                            <img
                              src={property.images[0]}
                              alt={property.title}
                              className="w-full h-96 object-cover rounded-lg"
                            />
                          ) : (
                            <div className="w-full h-96 bg-gray-200 rounded-lg flex items-center justify-center">
                              <span className="text-gray-500">
                                No Image Available
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="p-6">
                          <Link
                            href={`/properties/${property.id}`}
                            className="text-3xl font-bold text-gray-900 mb-4 hover:text-primary-600 hover:underline transition-colors duration-200"
                          >
                            {property.title}
                          </Link>
                          <p className="text-lg text-gray-600 mb-4">
                            {property.address}, {property.city}
                          </p>
                          <div className="flex items-center space-x-4 mb-6">
                            <span className="text-sm text-gray-500">
                              {property.bedrooms} bed
                            </span>
                            <span className="text-sm text-gray-500">•</span>
                            <span className="text-sm text-gray-500">
                              {property.bathrooms} bath
                            </span>
                            <span className="text-sm text-gray-500">•</span>
                            <span className="text-sm text-gray-500">
                              {property.propertyType}
                            </span>
                          </div>
                          <div className="flex justify-between items-center mb-6">
                            <span className="text-4xl font-bold text-primary-600">
                              ${property.price.toLocaleString()}
                            </span>
                            <span
                              className={`px-3 py-1 rounded-full text-sm font-medium ${
                                property.status === "AVAILABLE"
                                  ? "bg-green-100 text-green-800"
                                  : "bg-gray-100 text-gray-800"
                              }`}
                            >
                              {property.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {properties.length > 1 && (
                <>
                  <button
                    onClick={prevSlide}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50"
                  >
                    <ChevronLeft className="h-6 w-6 text-gray-600" />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50"
                  >
                    <ChevronRight className="h-6 w-6 text-gray-600" />
                  </button>

                  <div className="flex justify-center mt-6 space-x-2">
                    {properties.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`w-3 h-3 rounded-full ${
                          index === currentSlide
                            ? "bg-primary-600"
                            : "bg-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                No properties available at the moment.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Latest Announcements */}
      {announcements.length > 0 && (
        <section className="py-16 bg-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 flex items-center">
                <Bell className="h-8 w-8 mr-3 text-primary-600" />
                Latest Announcements
              </h2>
              <Link
                href="/announcements"
                className="text-primary-600 hover:text-primary-800 font-medium"
              >
                View All Announcements →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {announcements.map((announcement) => (
                <div
                  key={announcement.id}
                  className="bg-white rounded-lg shadow-md p-6"
                >
                  <div className="flex items-center mb-4">
                    <Calendar className="h-5 w-5 text-gray-400 mr-2" />
                    <span className="text-sm text-gray-500">
                      {new Date(announcement.createdAt).toLocaleDateString()}
                    </span>
                    <span
                      className={`ml-auto px-2 py-1 rounded-full text-xs font-medium ${
                        announcement.type === "URGENT"
                          ? "bg-red-100 text-red-800"
                          : announcement.type === "PROMOTION"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {announcement.type}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {announcement.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {announcement.content}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">
                      Priority: {announcement.priority}
                    </span>
                    <Link
                      href={`/announcements/${announcement.id}`}
                      className="text-primary-600 hover:text-primary-800 font-medium"
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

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
                    href="/announcements"
                    className="text-gray-400 hover:text-white"
                  >
                    Announcements
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="text-gray-400 hover:text-white"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="text-gray-400 hover:text-white">
                    Blog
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
