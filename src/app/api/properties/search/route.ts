import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    
    // Extract search parameters
    const location = searchParams.get('location')
    const propertyType = searchParams.get('propertyType')
    const minPrice = searchParams.get('minPrice')
    const maxPrice = searchParams.get('maxPrice')
    const bedrooms = searchParams.get('bedrooms')
    const bathrooms = searchParams.get('bathrooms')
    const minArea = searchParams.get('minArea')
    const maxArea = searchParams.get('maxArea')
    const features = searchParams.get('features')
    const yearBuilt = searchParams.get('yearBuilt')
    const garage = searchParams.get('garage')
    const pool = searchParams.get('pool')
    const garden = searchParams.get('garden')
    const furnished = searchParams.get('furnished')
    const petFriendly = searchParams.get('petFriendly')

    // Build where clause
    const where: any = {
      status: 'AVAILABLE', // Only show available properties by default
    }

    // Location filter (search in address, city, state)
    if (location) {
      where.OR = [
        { address: { contains: location, mode: 'insensitive' } },
        { city: { contains: location, mode: 'insensitive' } },
        { state: { contains: location, mode: 'insensitive' } },
      ]
    }

    // Property type filter
    if (propertyType) {
      where.propertyType = propertyType
    }

    // Price range filter
    if (minPrice || maxPrice) {
      where.price = {}
      if (minPrice) where.price.gte = parseInt(minPrice)
      if (maxPrice) where.price.lte = parseInt(maxPrice)
    }

    // Bedrooms filter
    if (bedrooms) {
      where.bedrooms = { gte: parseInt(bedrooms) }
    }

    // Bathrooms filter
    if (bathrooms) {
      where.bathrooms = { gte: parseInt(bathrooms) }
    }

    // Area range filter
    if (minArea || maxArea) {
      where.area = {}
      if (minArea) where.area.gte = parseInt(minArea)
      if (maxArea) where.area.lte = parseInt(maxArea)
    }

    // Year built filter
    if (yearBuilt) {
      where.yearBuilt = { gte: parseInt(yearBuilt) }
    }

    // Features filter
    if (features) {
      const featureList = features.split(',')
      where.features = {
        hasSome: featureList
      }
    }

    // Amenities filters
    if (garage === 'true') {
      where.garage = true
    }
    if (pool === 'true') {
      where.pool = true
    }
    if (garden === 'true') {
      where.garden = true
    }
    if (furnished === 'true') {
      where.furnished = true
    }
    if (petFriendly === 'true') {
      where.petFriendly = true
    }

    // Execute search
    const properties = await prisma.property.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json({ properties })
  } catch (error) {
    console.error('Search error:', error)
    return NextResponse.json({ error: 'Search failed' }, { status: 500 })
  }
}

