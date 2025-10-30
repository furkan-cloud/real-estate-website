import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10)
  
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@realestate.com' },
    update: {},
    create: {
      email: 'admin@realestate.com',
      password: hashedPassword,
      name: 'Admin User',
      role: 'ADMIN',
    },
  })

  console.log('Admin user created:', adminUser)

  // Create some sample properties
  const sampleProperties = [
    {
      title: 'Modern Family Home',
      description: 'Beautiful modern family home in downtown area with updated kitchen and hardwood floors.',
      price: 450000,
      bedrooms: 3,
      bathrooms: 2,
      area: 2000,
      propertyType: 'HOUSE' as const,
      status: 'AVAILABLE' as const,
      address: '123 Main Street',
      city: 'Downtown',
      state: 'CA',
      zipCode: '12345',
      country: 'US',
      images: ['/uploads/sample1.jpg', '/uploads/sample2.jpg'],
      features: ['Fireplace', 'Hardwood Floors', 'Updated Kitchen'],
      yearBuilt: 2020,
      parking: 2,
      garage: true,
      pool: false,
      garden: true,
      furnished: false,
      petFriendly: true,
      userId: adminUser.id,
    },
    {
      title: 'Luxury Apartment',
      description: 'Spacious luxury apartment with city views and modern amenities.',
      price: 320000,
      bedrooms: 2,
      bathrooms: 2,
      area: 1200,
      propertyType: 'APARTMENT' as const,
      status: 'AVAILABLE' as const,
      address: '456 Oak Avenue',
      city: 'Uptown',
      state: 'CA',
      zipCode: '12346',
      country: 'US',
      images: ['/uploads/sample3.jpg'],
      features: ['City Views', 'Modern Appliances', 'Balcony'],
      yearBuilt: 2018,
      parking: 1,
      garage: false,
      pool: true,
      garden: false,
      furnished: false,
      petFriendly: false,
      userId: adminUser.id,
    },
    {
      title: 'Cozy Townhouse',
      description: 'Charming townhouse perfect for first-time buyers.',
      price: 280000,
      bedrooms: 2,
      bathrooms: 1,
      area: 900,
      propertyType: 'TOWNHOUSE' as const,
      status: 'SOLD' as const,
      address: '789 Pine Street',
      city: 'Suburbs',
      state: 'CA',
      zipCode: '12347',
      country: 'US',
      images: ['/uploads/sample4.jpg'],
      features: ['Quiet Neighborhood', 'Small Garden', 'Updated Bathroom'],
      yearBuilt: 2015,
      parking: 1,
      garage: false,
      pool: false,
      garden: true,
      furnished: false,
      petFriendly: true,
      userId: adminUser.id,
    },
  ]

  for (const property of sampleProperties) {
    await prisma.property.create({
      data: property,
    })
  }

  console.log('Sample properties created')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

