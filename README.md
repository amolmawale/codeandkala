# CODE & KALA — Official Full-Stack Website

**Where Creativity Meets Technology.**

Official full-stack creative digital agency website for **CODE & KALA**, built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Zod**, and a real SQL database (**SQLite via Node's built-in `node:sqlite`** out of the box, plus a production **Supabase PostgreSQL + RLS migration**).

---

## Features

- **Brand Identity**: Warm Ivory (`#F7F3ED`), Charcoal (`#242424`), Terracotta (`#B9684B`), and White (`#FFFFFF`), combining `Cormorant Garamond` serif accents with `Plus Jakarta Sans`.
- **All 16+ Pages**:
  - Home (`/`), About Us (`/about`), Services (`/services`), Website Development (`/services/website-development`)
  - Flagship **Digital Invitations** hub (`/digital-invitations`) + individual category pages:
    - Wedding Invitations (`/digital-invitations/wedding`)
    - Birthday Invitations (`/digital-invitations/birthday`)
    - Engagement Invitations (`/digital-invitations/engagement`)
    - Anniversary Invitations (`/digital-invitations/anniversary`)
    - Other Special Occasions (`/digital-invitations/special-occasions`)
  - Interactive **Live Demo Invitation Websites** (`/demo/[slug]`) with live countdowns, event schedules, and interactive sample RSVP
  - Filterable & searchable **Invitation Gallery / Portfolio** (`/portfolio`)
  - **Contact & Enquiry Form** (`/contact`) with reference image upload, validation, honeypot spam protection, and rate limiting
  - Privacy Policy (`/privacy-policy`), Terms & Conditions (`/terms-and-conditions`), custom 404 & loading states
  - Secure **Admin Login** (`/admin/login`) & **Admin Dashboard** (`/admin`)
- **Full-Stack Backend & Admin Dashboard**:
  - Customer enquiries inbox with status tracking (`New`, `Contacted`, `In Progress`, `Completed`, `Cancelled`), WhatsApp reply links, and reference image previews
  - Full CRUD for Services, Invitation Categories (with image uploads), Portfolio & Invitation Designs (with Live Demo URLs & image uploads)
  - Verified Testimonials manager (empty by default so no fake client reviews are ever displayed)
  - Live Site Content, Announcement Banner, Contact Details & Social Media Links editor
  - Newsletter subscriptions

---

## Quick Start (Local Development)

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local` and update the secrets:
```bash
cp .env.example .env.local
```

Important variables in `.env.local`:
- `SESSION_SECRET`: Strong 64-character random hex string for signing HTTP-only admin cookies
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` / `ADMIN_NAME`: Initial owner credentials created when initializing an empty database
- `DATABASE_PATH`: Path to local SQLite file (default `./data/codeandkala.db`)

### 3. Seed & Run
The SQLite database automatically creates all tables and seeds sample data on first run, or you can run:
```bash
npm run seed
npm run dev
```

Visit:
- **Public Website**: `http://localhost:3000`
- **Admin Login**: `http://localhost:3000/admin/login`

---

## Deploying to Production (Supabase + Hosting)

### Option A: Single-Server / Persistent Volume (Railway, Render, Fly.io, VPS)
1. Set `SESSION_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `NEXT_PUBLIC_SITE_URL`, and `DATABASE_PATH=/data/codeandkala.db` on a mounted persistent volume.
2. Mount `/public/uploads` to persistent storage (or configure S3/Supabase Storage).
3. Run `npm run build && npm run start`.

### Option B: Supabase PostgreSQL + Storage (Vercel / Cloud)
1. Create a new project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** in Supabase and run `supabase/migrations/001_initial_schema.sql`. This creates all tables, indexes, and strict Row-Level Security (RLS) policies with `admin_profiles` role-based access control.
3. In **Supabase Storage**, create a bucket named `codeandkala-media` with public read access for `categories/*` and `portfolio/*` and restricted admin access for `references/*`.
4. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` to your hosting provider's environment variables.
5. Update `src/lib/db.ts` and `src/lib/upload.ts` to point to the Supabase client when running in serverless environments without local disk persistence.

---

## Security Notes
- Admin credentials and `SESSION_SECRET` are **never** exposed in frontend code.
- Passwords are hashed with Node `crypto.scryptSync` + per-user random salt and verified with timing-safe comparison.
- Admin sessions use HMAC-SHA256 signed `HttpOnly`, `SameSite=Lax` cookies (`Secure` in production).
- Public forms include Zod validation, honeypot spam fields, rate limiting, and magic-byte image verification (JPG/PNG/WebP/GIF, max 5 MB).
