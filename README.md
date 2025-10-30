# Real Estate Website

A modern real estate website built with Next.js, TypeScript, Tailwind CSS, and PostgreSQL.

## Features

- 🏠 **Property Listings**: Browse and search through real estate properties
- 🔍 **Advanced Filters**: Filter properties by location, type, price range, and more
- 📱 **Responsive Design**: Mobile-first design that works on all devices
- 📞 **Contact Page**: Get in touch with our real estate agents
- 👨‍💼 **Admin Panel**: Manage properties and announcements
- 🗄️ **Database Integration**: PostgreSQL with Prisma ORM
- 🎨 **Modern UI**: Beautiful interface with Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod validation

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd real-estate-site
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Update the `.env.local` file with your database credentials:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/realestate_db?schema=public"
   JWT_SECRET="your-jwt-secret-key-here"
   NEXTAUTH_SECRET="your-secret-key-here"
   ```

4. **Set up the database**
   ```bash
   # Generate Prisma client
   npm run db:generate
   
   # Push schema to database
   npm run db:push
   
   # Optional: Open Prisma Studio to view data
   npm run db:studio
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── admin/             # Admin panel pages
│   ├── contact/           # Contact page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
├── lib/                   # Utility functions
└── types/                 # TypeScript type definitions

prisma/
└── schema.prisma          # Database schema
```

## Database Schema

The application uses the following main models:

- **User**: Admin users and agents
- **Property**: Real estate listings
- **Contact**: Contact form submissions

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:push` - Push schema changes to database
- `npm run db:migrate` - Create and run migrations
- `npm run db:generate` - Generate Prisma client
- `npm run db:studio` - Open Prisma Studio

## Features Overview

### Home Page
- Hero section with search functionality
- Property filters (location, type, price)
- Featured properties grid
- Responsive navigation

### Contact Page
- Contact form with validation
- Office information and hours
- Multiple contact methods

### Admin Panel
- Property management dashboard
- Add/edit/delete properties
- Statistics overview
- Property status management

## Next Steps

1. **Authentication**: Implement user login/logout
2. **Image Upload**: Add property image management
3. **Search Functionality**: Implement advanced search
4. **Email Integration**: Contact form email notifications
5. **Map Integration**: Property location maps
6. **SEO Optimization**: Meta tags and sitemap

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.