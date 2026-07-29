# Kaamil Interior Decor

Mobile-first e-commerce and portfolio site for **Kaamil Interior Decor / Kaamil Workshop** —
architectural aluminium, bespoke furniture and turnkey interior solutions.

- **Frontend:** Next.js 16 (App Router, React 19), Tailwind CSS 4, Framer Motion
- **Backend:** Supabase (Auth, Postgres, Storage)
- **AI concierge:** OpenAI Responses API ("Kaamil Bot", Somali + English)

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for the full architecture,
database schema and component map.

## Quick start

```bash
npm install
cp .env.example .env.local   # optional — see "Showroom mode" below
npm run dev                  # http://localhost:3000
```

## Showroom mode

Every read falls back to a curated demo catalogue when Supabase credentials are
absent, so the whole site — including both dashboards — renders without any
external service. Writes are rejected with a readable notice instead of failing.
Fill in `.env.local` to switch to live data:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key (browser-safe) |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only; storage/seed scripts |
| `OPENAI_API_KEY` | Enables the AI concierge (falls back to a scripted bilingual assistant) |
| `OPENAI_MODEL` | Defaults to `gpt-4o` |

## Database

Run [`supabase/schema.sql`](supabase/schema.sql) in the Supabase SQL editor. It
creates `profiles`, `products`, `project_gallery`, `lead_inquiries`, `orders`,
`saved_designs`, the public `gallery` storage bucket, and the row-level security
policies for public reads, anonymous lead capture and admin-only writes.

Promote an admin after their first sign-up:

```sql
update public.profiles set role = 'admin' where email = 'you@example.com';
```

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Hero, disciplines, portfolio preview, workshop, collection, delivery, consultation CTA |
| `/collection`, `/collection/[slug]` | Made-to-order catalogue with per-piece quote requests |
| `/gallery` | Filterable portfolio with lightbox previews and quote requests |
| `/consultation` | Complimentary design & on-site consultation booking |
| `/login` | Client/admin authentication |
| `/account`, `/account/orders`, `/account/designs` | Client portal: orders, invoices, saved designs, consultation status |
| `/admin`, `/admin/gallery`, `/admin/products`, `/admin/inquiries` | Management portal: gallery CRUD + reordering, catalogue CRUD, lead pipeline |
| `/api/chat`, `/api/leads` | Kaamil Bot completions and lead capture |

## Scripts

```bash
npm run dev     # dev server
npm run build   # production build
npm run lint    # eslint
npx tsc --noEmit  # typecheck
node scripts/generate-placeholder-art.mjs  # regenerate public/art placeholders
```

Placeholder artwork in `public/art` stands in for photography; replace it with
real installation images (or Supabase Storage URLs) before launch.
