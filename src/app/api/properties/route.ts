import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const page = parseInt(searchParams.get('page') || '1')
        const limit = parseInt(searchParams.get('limit') || '10')
        const skip = (page - 1) * limit

        const properties = await prisma.property.findMany({
            where: {
                status: "AVAILABLE"
            },
            skip,
            take: limit,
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

        const total = await prisma.property.count()

        return NextResponse.json({
            properties,
            pagination: {
                page,
                limit,
                total,
                pages: Math.ceil(total / limit),
            },
        })
    } catch (error) {
        console.error('Error fetching properties:', error)
        return NextResponse.json({ error: 'Failed to fetch properties' }, { status: 500 })
    }
}

export async function POST(request: NextRequest) {
    try {
        const data = await request.json()

        // Get the admin user ID
        const adminUser = await prisma.user.findUnique({
            where: { email: 'admin@realestate.com' }
        })

        if (!adminUser) {
            return NextResponse.json({ error: 'Admin user not found' }, { status: 404 })
        }

        const property = await prisma.property.create({
            data: {
                ...data,
                userId: adminUser.id,
            },
        })

        return NextResponse.json(property, { status: 201 })
    } catch (error) {
        console.error('Error creating property:', error)
        return NextResponse.json({ error: 'Failed to create property' }, { status: 500 })
    }
}
