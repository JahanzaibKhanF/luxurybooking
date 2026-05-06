# 🏢 Centaurus Apartments — luxurybooking

A premium apartment showcase website built with **Next.js 14 (App Router)**, **Tailwind CSS**, **Prisma ORM**, **PostgreSQL**, and **Cloudinary**.

---

## ✨ Features

### Public Website
- **Homepage** with hero image slider (admin-managed) + apartment grid
- **Apartment detail page** with image gallery, lightbox viewer, description, and contact section
- Fully responsive, Airbnb-style premium design
- SEO-ready with proper metadata

### Admin Panel (`/admin`)
- Cookie-based password protection (no heavy auth library)
- Dashboard with stats
- Full apartment CRUD (create, edit, delete)
- Multi-image upload via Cloudinary with cover image selection
- Hero slider image management
- Contact info management

---

## 🗂 Project Structure

```
luxurybooking/
├── app/
│   ├── (public)/               # Public-facing routes
│   │   ├── layout.tsx          # Navbar + Footer wrapper
│   │   ├── page.tsx            # Homepage
│   │   └── apartments/[id]/    # Apartment detail page
│   ├── admin/                  # Admin panel
│   │   ├── layout.tsx
│   │   ├── page.tsx            # Dashboard
│   │   ├── login/page.tsx
│   │   ├── apartments/
│   │   │   ├── page.tsx        # List all
│   │   │   ├── new/page.tsx    # Create
│   │   │   └── [id]/edit/      # Edit
│   │   └── settings/page.tsx
│   ├── api/
│   │   ├── admin/login/        # POST: authenticate
│   │   ├── admin/logout/       # POST: clear session
│   │   ├── apartments/         # GET (list), POST (create)
│   │   ├── apartments/[id]/    # GET, PUT, DELETE
│   │   ├── upload/             # POST: Cloudinary upload
│   │   └── settings/           # GET, PUT
│   ├── globals.css
│   ├── layout.tsx
│   └── not-found.tsx
├── components/
│   ├── public/
│   │   ├── Navbar.tsx
│   │   ├── HeroSlider.tsx
│   │   ├── ApartmentCard.tsx
│   │   ├── ImageGallery.tsx
│   │   ├── ContactSection.tsx
│   │   └── Footer.tsx
│   └── admin/
│       ├── AdminSidebar.tsx
│       ├── ApartmentForm.tsx
│       ├── ImageUploader.tsx
│       ├── SettingsForm.tsx
│       └── DeleteApartmentButton.tsx
├── lib/
│   ├── prisma.ts               # Prisma client singleton
│   ├── cloudinary.ts           # Cloudinary helpers
│   └── auth.ts                 # Cookie-based auth
├── prisma/
│   ├── schema.prisma
│   └── seed.js
├── middleware.ts               # Admin route protection
├── .env.example
└── next.config.js
```

---

## 🚀 Setup Instructions

### 1. Prerequisites

- Node.js 18+ installed
- PostgreSQL database (local or hosted — see options below)
- Cloudinary account (free tier works great)

### 2. Clone & Install

```bash
# Copy project files to your directory
cd luxurybooking
npm install
```

### 3. Set Up Environment Variables

```bash
cp .env.example .env
```

Edit `.env` with your values:

```env
# PostgreSQL connection string
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/luxurybooking"

# Cloudinary (get from cloudinary.com dashboard)
CLOUDINARY_CLOUD_NAME="your_cloud_name"
CLOUDINARY_API_KEY="your_api_key"
CLOUDINARY_API_SECRET="your_api_secret"

# Admin password (plain text for dev OR hashed with bcrypt for production)
# Option A — plain text (development only):
ADMIN_PASSWORD="admin123"

# Option B — bcrypt hash (recommended for production):
# Generate with: node -e "const b=require('bcryptjs');console.log(b.hashSync('yourpassword',10))"
ADMIN_PASSWORD_HASH="$2a$10$..."

NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 4. Set Up Database

#### Option A: Local PostgreSQL
```bash
# Create the database
createdb luxurybooking

# Or via psql:
psql -U postgres -c "CREATE DATABASE luxurybooking;"
```

#### Option B: Free Hosted (Neon.tech — recommended)
1. Go to [neon.tech](https://neon.tech) → Create project
2. Copy the connection string → paste in `DATABASE_URL`

#### Option C: Supabase
1. Go to [supabase.com](https://supabase.com) → New project
2. Go to Settings → Database → Connection String → paste in `DATABASE_URL`

### 5. Run Prisma Migrations

```bash
# Push schema to database
npm run db:push

# Seed default settings
npm run db:seed
```

### 6. Set Up Cloudinary

1. Sign up at [cloudinary.com](https://cloudinary.com) (free tier: 25 GB storage, 25 GB bandwidth/month)
2. From the Dashboard, copy:
   - **Cloud Name**
   - **API Key**
   - **API Secret**
3. Paste into `.env`

### 7. Set Admin Password

**Development (easy):**
```env
ADMIN_PASSWORD="admin123"
```

**Production (secure):**
```bash
node -e "const b=require('bcryptjs'); console.log(b.hashSync('your_secure_password', 10))"
# Copy output → paste as ADMIN_PASSWORD_HASH in .env
```

### 8. Start Development Server

```bash
npm run dev
```

Visit:
- **Website:** http://localhost:3000
- **Admin:** http://localhost:3000/admin (login with your password)

---

## 📋 Prisma Schema Reference

```prisma
model Apartment {
  id          String           @id @default(cuid())
  title       String
  description String
  type        String           // "Studio", "1 Bedroom", "2 Bedroom", etc.
  view        String           // "Margalla View", "City View", etc.
  coverId     String?          // ID of the selected cover ApartmentImage
  createdAt   DateTime         @default(now())
  updatedAt   DateTime         @updatedAt
  images      ApartmentImage[]
}

model ApartmentImage {
  id          String    @id @default(cuid())
  url         String    // Cloudinary URL
  publicId    String    // Cloudinary public_id (for deletion)
  apartment   Apartment @relation(...)
  apartmentId String
  createdAt   DateTime  @default(now())
}

model Setting {
  id        String   @id @default(cuid())
  key       String   @unique  // "hero", "contact_phone", "contact_email"
  value     String            // JSON array for hero, plain string for others
  updatedAt DateTime @updatedAt
}
```

---

## 🔌 API Reference

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/admin/login` | Authenticate admin |
| POST | `/api/admin/logout` | Clear session |
| GET | `/api/apartments` | List all apartments |
| POST | `/api/apartments` | Create apartment |
| GET | `/api/apartments/:id` | Get single apartment |
| PUT | `/api/apartments/:id` | Update apartment |
| DELETE | `/api/apartments/:id` | Delete apartment + images |
| POST | `/api/upload` | Upload image to Cloudinary |
| GET | `/api/settings` | Get all settings |
| PUT | `/api/settings` | Update settings |

---

## 🚢 Production Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
# Project Settings → Environment Variables
```

### Environment Variables for Production
Add all variables from `.env.example` to your hosting platform:
- `DATABASE_URL` — Use a hosted DB (Neon, Supabase, Railway)
- `CLOUDINARY_*` — Same as development
- `ADMIN_PASSWORD_HASH` — Use bcrypt hash, NOT plain text
- `NEXT_PUBLIC_APP_URL` — Your production domain

### Post-Deploy
```bash
# Run migrations on production DB (if using Neon/Supabase)
DATABASE_URL="your_prod_url" npx prisma db push
DATABASE_URL="your_prod_url" node prisma/seed.js
```

---

## 🛠 Common Commands

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run db:push      # Push Prisma schema to DB
npm run db:seed      # Seed default settings
npm run db:studio    # Open Prisma Studio (DB GUI)
npx prisma generate  # Regenerate Prisma client
```

---

## 🎨 Customization

### Adding Apartment Types or Views
Edit the arrays in `components/admin/ApartmentForm.tsx`:
```tsx
const TYPES = ['Studio', '1 Bedroom', '2 Bedroom', '3 Bedroom', 'Penthouse'];
const VIEWS = ['Margalla View', 'City View', 'Garden View', 'Pool View', 'Dual View'];
```

### Updating Contact Info
Go to `/admin/settings` to update phone, email, and hero images.

### Changing Branding
- Company name: Search/replace "Centaurus" across components
- Colors: Edit `tailwind.config.js` (gold accent, stone palette)
- Fonts: Edit `app/globals.css` Google Fonts import

---

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Database | PostgreSQL |
| ORM | Prisma |
| Image Storage | Cloudinary |
| Auth | Cookie-based (bcryptjs) |
| Deployment | Vercel |

---

Built with ❤️ for Centaurus Apartments, Islamabad.
