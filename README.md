# Kaamil Interior Decor

A modern, mobile-first e-commerce and portfolio website for **Kaamil Interior Decor / Kaamil Workshop** — specialists in architectural aluminium, bespoke furniture and turnkey interior solutions.

Built as a luxury architectural brand: deep-charcoal canvas, champagne-gold accents, refined serif/sans typography and smooth micro-animations.

## Tech Stack

| Layer      | Technology                                        |
| ---------- | ------------------------------------------------- |
| Frontend   | Next.js 15 (App Router), React 19, TypeScript     |
| Styling    | Tailwind CSS v4, Framer Motion                    |
| Backend/DB | Supabase (Auth, PostgreSQL, Storage)              |
| AI         | OpenAI API (GPT-4o) — "Kaamil Bot" concierge      |
| Icons      | lucide-react, fonts: Playfair Display + Inter     |

> The app runs **out of the box in showcase mode** using local sample data.
> Add Supabase and OpenAI keys to enable auth, live CRUD and the AI assistant.

## Getting Started

```bash
npm install
cp .env.example .env.local   # fill in keys (optional for showcase mode)
npm run dev                  # http://localhost:3000
```

### Environment variables

See `.env.example`:

- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase project API.
- `OPENAI_API_KEY` (+ optional `OPENAI_MODEL`) — Kaamil Bot chat assistant.

## Database Setup (Supabase)

1. Create a project at [supabase.com](https://supabase.com).
2. Open the **SQL editor** and run [`supabase/schema.sql`](./supabase/schema.sql).
   It creates the tables, enums, Row Level Security policies, a storage bucket
   for images, and a trigger that provisions a `profiles` row on sign-up.
3. Copy the project URL + anon key into `.env.local`.
4. To create an admin, sign up in the app, then in SQL:
   ```sql
   update public.profiles set role = 'admin' where id = '<user-uuid>';
   ```

### Schema overview

| Table             | Purpose                                                        |
| ----------------- | -------------------------------------------------------------- |
| `profiles`        | One row per auth user (`role`: `admin` / `client`).            |
| `products`        | Catalog items for the e-commerce/quote flow.                   |
| `project_gallery` | Completed-installation portfolio items (filterable, orderable).|
| `lead_inquiries`  | Leads captured from the quote form and Kaamil Bot.             |
| `orders`          | Client order history (user dashboard).                         |
| `saved_designs`   | Client-saved project designs.                                  |

RLS: portfolio/products are publicly readable when published; only admins can
write. Anyone (including anonymous visitors) can submit a lead; only admins can
read/manage leads. Clients see only their own orders and saved designs.

## Architecture

```
src/
  app/
    layout.tsx            Root layout: fonts, Navbar, Footer, Kaamil Bot
    page.tsx              Home (Hero, Services, Workshop, Delivery, CTA)
    gallery/              Filterable portfolio + lightbox + quote request
    dashboard/            Client portal (orders, designs, invoices, consults)
    admin/                Admin CRUD portal (gallery/products/inquiries)
    login/                Supabase email/password auth
    api/
      chat/route.ts       OpenAI-powered Kaamil Bot endpoint
      lead/route.ts       Validated lead-capture endpoint
  components/             UI: home sections, gallery, dashboard, admin, bot
  lib/
    supabase/             Browser/server/middleware clients (+ null fallbacks)
    data.ts               Gallery/product fetchers with sample fallback
    validation.ts         Input sanitisation for API routes
    constants.ts, types.ts, sampleData.ts
  middleware.ts           Session refresh + route guards for /admin, /dashboard
supabase/schema.sql       Full database schema + RLS + storage
```

## Features

- **Luxury brand design** — charcoal + champagne-gold system, generous
  whitespace, gradient hero with ambient lighting, Framer Motion reveals.
- **Filterable portfolio** with high-res lightbox and per-project quote requests.
- **Admin dashboard (CRUD)** — add / publish / reorder / delete gallery
  projects and triage lead inquiries without touching code.
- **Client portal** — order history, saved designs, invoices and consultation
  status, gated by Supabase auth.
- **Kaamil Bot** — floating bilingual (Somali + English) AI concierge that
  answers catalog queries and captures leads.

## Scripts

```bash
npm run dev      # start dev server
npm run build    # production build
npm run start    # run the production build
npm run lint     # eslint
```
