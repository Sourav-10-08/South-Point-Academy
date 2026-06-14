# South Point Academy — School Website

A fully functional, modern, responsive website for **South Point Academy, Badrajote, Siliguri**, built with Next.js 15, TypeScript, Tailwind CSS, shadcn-style UI, Framer Motion and Supabase.

The site works **out of the box in demo mode** (using bundled sample data) and becomes fully dynamic once you connect a free Supabase project.

---

## ✨ Features

**Public website**

- Home with hero slider, about, why-choose-us, principal message, stats, academics, facilities, events, news, gallery preview, testimonials & CTA
- About (history, vision, mission, core values, leadership, principal message)
- Academics (Nursery → Higher Secondary with curriculum, subjects, approach, activities)
- Admissions (process, eligibility, documents, fee structure, **online application form**)
- Faculty (searchable, database-driven)
- Facilities, Gallery (albums + filters + **lightbox**), Events (list + detail), News & Notice Board (list + detail), Contact (info + Google Map + form)
- Dark mode, WhatsApp floating button, newsletter, social links, scroll-to-top, loading skeletons, toasts, pagination, animations

**Admin dashboard** (`/admin`)

- Supabase email/password authentication with route protection (middleware + layout guard)
- Dashboard overview with live counts
- CRUD for Teachers, Events, News, Gallery (with **Supabase Storage** uploads)
- Manage Admissions (view + status: Pending / Approved / Rejected)
- Manage Contact Messages (view, mark read/unread, delete)

**SEO & performance**

- Dynamic metadata, Open Graph, Twitter cards, dynamically generated OG image & favicon
- `sitemap.xml`, `robots.txt`, JSON-LD **School** structured data
- `next/image` optimization, lazy loading, mostly static/streamed rendering

---

## 🧱 Tech Stack

| Area     | Technology |
| -------- | ---------- |
| Framework | Next.js 15 (App Router) + TypeScript |
| Styling | Tailwind CSS + shadcn-style components |
| Animation | Framer Motion + Embla Carousel |
| Forms | React Hook Form + Zod |
| Backend | Supabase (PostgreSQL, Auth, Storage) |
| Data | Server Actions + Server Components |

---

## 🎨 Brand Theme

| Token | Value |
| ----- | ----- |
| Primary | `#0F172A` |
| Secondary | `#2563EB` |
| Accent | `#F59E0B` |
| Background | `#FFFFFF` |
| Text | `#1E293B` |
| Fonts | Poppins (headings) · Inter (body) |

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. (Optional) configure Supabase — see below.
#    Without this the site runs in demo mode with sample data.
cp .env.example .env.local   # then fill in values

# 3. Run the dev server
npm run dev
# open http://localhost:3000
```

> **Demo mode:** if no Supabase keys are present, public pages render bundled
> sample data and forms simulate success. The admin login page shows a setup
> notice. Add Supabase keys to enable the full backend.

---

## 🗄️ Supabase Setup (Free Tier)

### 1. Create a project

1. Go to [supabase.com](https://supabase.com) → **New project**.
2. Choose a name, database password and region, then create it.

### 2. Run the database schema

1. Open **SQL Editor** → **New query**.
2. Paste the contents of [`supabase/schema.sql`](./supabase/schema.sql) and **Run**.
   - This creates all tables, the `admission_status` enum, indexes, **Row Level Security** policies and the public **`media`** storage bucket.
3. (Optional) Paste [`supabase/seed.sql`](./supabase/seed.sql) and **Run** to load realistic demo content.

### 3. Get your API keys

**Project Settings → API**, then copy into `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR-ANON-KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR-SERVICE-ROLE-KEY
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

### 4. Create an admin user

**Authentication → Users → Add user** (enter an email + password, mark as
auto-confirmed). Use those credentials to sign in at `/admin/login`.

> Any authenticated Supabase user can access the dashboard. RLS allows the
> public to read content and submit admissions / messages, while only
> authenticated users can manage data.

---

## 📁 Project Structure

```
src/
├─ app/
│  ├─ (public)/            # Public site (navbar + footer layout)
│  │  ├─ page.tsx          # Home
│  │  ├─ about, academics, admissions, faculty,
│  │  │  facilities, gallery, contact/
│  │  ├─ events/ + events/[slug]/
│  │  └─ news/ + news/[slug]/
│  ├─ admin/
│  │  ├─ login/            # Auth page
│  │  └─ (dashboard)/      # Protected admin (sidebar layout)
│  │     ├─ page.tsx       # Overview
│  │     └─ admissions, teachers, events, news, gallery, messages/
│  ├─ layout.tsx           # Root layout, fonts, JSON-LD
│  ├─ sitemap.ts / robots.ts
│  ├─ opengraph-image.tsx / icon.tsx
│  └─ globals.css
├─ components/             # UI primitives, cards, forms, layout, admin
├─ hooks/                  # use-toast
├─ lib/
│  ├─ actions/             # Server Actions (public + CRUD + auth)
│  ├─ supabase/            # client / server / admin / middleware clients
│  ├─ data.ts              # Read layer (Supabase or seed fallback)
│  ├─ validations.ts       # Zod schemas
│  ├─ constants.ts, content.ts, seo.ts, seed-data.ts
│  └─ database.types.ts
├─ middleware.ts           # Session refresh + /admin protection
supabase/
├─ schema.sql              # Tables, RLS, storage bucket
└─ seed.sql                # Sample data
```

---

## 🛠️ Customisation

- **School details** (name, contact, address, social links): `src/lib/constants.ts`
- **Editorial content** (facilities, academics, values, testimonials, fees): `src/lib/content.ts`
- **Colours / theme**: CSS variables in `src/app/globals.css`
- **Navigation**: `NAV_LINKS` in `src/lib/constants.ts`

---

## ☁️ Deployment

See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for a full step-by-step guide (Vercel recommended).

```bash
npm run build   # production build
npm run start   # serve the build locally
```

---

## 📜 Available Scripts

| Command | Description |
| ------- | ----------- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

---

## License

Built for South Point Academy. Customise freely for the school's use.
