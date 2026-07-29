# Architecture — Kaamil Interior Decor

## 1. Design direction

| Token | Value | Use |
| --- | --- | --- |
| `charcoal` | `#0f1115` | Page background |
| `charcoal-raised` | `#14171d` | Cards, alternating sections |
| `charcoal-line` | `#23262e` | Hairline borders |
| `champagne` | `#d4af37` | Primary accent, CTAs |
| `champagne-muted` | `#c5a059` | Eyebrows, icons |
| `amber-warm` | `#e8bf6a` | Hover state, warnings |
| `bone` / `bone-muted` | `#f4f1ea` / `#a8a49b` | Text |

- Headings: **Playfair Display**, Title Case, `font-weight: 400`, negative tracking.
- Body: **Inter**, 14–18px, generous line height.
- Eyebrow labels: 11px uppercase, `0.32em` tracking (`.eyebrow`).
- Sections use `py-20 → py-28` with a `max-w-6xl` measure for high negative space.
- Motion is confined to `Reveal` (rise + fade on scroll), gallery layout
  transitions and the chat panel; all respect `prefers-reduced-motion`.

Tokens live in `src/app/globals.css` under Tailwind 4's `@theme inline`, so they
are available as `bg-charcoal`, `text-champagne`, `font-display`, etc.

## 2. Application structure

```
src/
  app/
    layout.tsx                  fonts, metadata, header/footer, Kaamil Bot
    page.tsx                    home: hero → services → portfolio → workshop → collection → delivery → CTA
    collection/page.tsx         catalogue grouped by discipline
    collection/[slug]/page.tsx  piece detail + quote request + related pieces
    gallery/page.tsx            filterable portfolio (?category= deep links)
    consultation/page.tsx       complimentary site-visit booking
    login/page.tsx              sign in / create account
    account/                    client portal (overview, orders & invoices, saved designs)
    admin/                      management portal (overview, gallery, collection, inquiries)
    api/chat/route.ts           Kaamil Bot completions
    api/leads/route.ts          chatbot lead capture
  components/
    layout/                     site-header, site-footer
    marketing/                  hero, services, workshop, delivery, consultation-cta
    catalog/product-card.tsx
    gallery/gallery-explorer.tsx  filters + lightbox + inline quote form
    forms/lead-form.tsx         shared quote/consultation form
    admin/                      project-editor, product-editor (CRUD + reorder)
    dashboard/dashboard-shell.tsx
    chat/kaamil-bot.tsx         floating bilingual concierge widget
    ui/                         section, button-link, reveal
  lib/
    site.ts, types.ts, demo-data.ts
    supabase/{env,client,server,admin}.ts
    data/{catalog,inquiries,account}.ts   read layer with demo fallback
    actions/{leads,auth,admin,form-state}.ts  server actions
    bot/{prompt,fallback}.ts    system prompt + scripted bilingual replies
    auth.ts                     getProfile / requireProfile / requireAdmin
  proxy.ts                      Supabase session refresh (Next 16 renamed middleware → proxy)
supabase/schema.sql             tables, RLS, storage bucket
scripts/generate-placeholder-art.mjs
```

### Rendering model

- Marketing and dashboard pages are Server Components; data is fetched through
  `src/lib/data/*` which returns the demo catalogue when Supabase is absent.
- Mutations are Server Actions (`"use server"`), validated server-side and
  re-authorised with `requireAdmin()` — Server Actions are POST-reachable, so
  authorisation never relies on the UI.
- Interactivity (filters, lightbox, chat, editors) is isolated in Client
  Components that receive server-fetched props.
- `proxy.ts` refreshes the auth cookie for `/account`, `/admin` and `/login`
  before those routes render.

## 3. Database schema (Supabase Postgres)

```
profiles          id (uuid, → auth.users) · email · full_name · phone · role(user_role) · created_at
products          id · slug (unique) · name · category(product_category) · summary · description
                  price_from(numeric) · currency · lead_time_weeks · image_url · materials(text[])
                  is_published · created_at · updated_at
project_gallery   id · title · category · location · year · description · image_url
                  sort_order(int) · is_published · created_at
lead_inquiries    id · created_at · kind(inquiry_kind) · status(inquiry_status) · full_name · phone
                  location · message · language('en'|'so') · product_id → products
                  project_id → project_gallery · user_id → auth.users
orders            id · reference (unique) · user_id → auth.users · status(order_status)
                  total_amount · balance_due · currency · items(jsonb) · created_at
saved_designs     id · user_id → auth.users · title · notes · product_id → products · image_url
```

Enums: `user_role`, `product_category`, `inquiry_kind`, `inquiry_status`,
`order_status`.

### Row-level security

| Table | anon | authenticated client | admin |
| --- | --- | --- | --- |
| `products`, `project_gallery` | read published | read published | full write |
| `lead_inquiries` | insert only | insert + read own | read/update all |
| `orders`, `saved_designs` | — | own rows | full |
| `profiles` | — | own row | read all |

`public.is_admin()` is a `security definer` helper used by every admin policy so
policies never recurse through `profiles`. A trigger on `auth.users` mirrors new
sign-ups into `profiles`; promote an admin with a single `update`.

Images live in the public `gallery` storage bucket; admin-only writes, public
reads. `next.config.ts` whitelists `<project>.supabase.co/storage/v1/object/public/**`
for `next/image`.

## 4. Lead flow

1. Visitor submits the quote dialog, product page form, or consultation page →
   `submitLead` server action → `lead_inquiries` (`kind = quote | consultation`).
2. Kaamil Bot captures name, phone and location in-chat → `POST /api/leads`
   (`kind = chatbot`, transcript stored in `message`).
3. `/admin/inquiries` lists every lead with a status pipeline
   (`new → contacted → scheduled → won | lost`) and click-to-call numbers.
4. Signed-in clients see their own consultation status in `/account`.

## 5. Kaamil Bot

- `POST /api/chat` with `{ messages: [{ role, content }] }`; last 12 turns only.
- System prompt (`src/lib/bot/prompt.ts`) injects the live catalogue, studio
  facts and the concierge voice; it instructs the model to answer in the guest's
  language (Somali or English) and to gather one lead detail per message.
- Model: `OPENAI_MODEL` (default `gpt-4o`) via the OpenAI Responses API.
- Without `OPENAI_API_KEY` — or when the API errors — the route falls back to
  deterministic bilingual replies (`src/lib/bot/fallback.ts`) so the widget still
  answers pricing, lead-time, discipline and consultation questions.

## 6. Deployment notes

1. Create the Supabase project, run `supabase/schema.sql`, upload photography to
   the `gallery` bucket.
2. Set the five environment variables in the hosting provider.
3. Sign up, then promote your account to `admin` to unlock `/admin`.
4. Replace `public/art/*.svg` with real installation photography and update
   `image_url` values (or manage them entirely from `/admin/gallery`).
