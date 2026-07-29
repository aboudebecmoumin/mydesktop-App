# Test Report — Kaamil Interior Decor (PR #2)

**How tested:** Ran the Next.js 15 app locally in showcase mode (no env vars → Supabase/OpenAI return null, sample data + canned responses) via `npm run dev` on http://localhost:3001, and exercised the full golden path end-to-end through the browser UI (desktop + a resized mobile viewport).

**Overall result:** All six test areas passed. No functional failures. One non-app console artifact noted below.

---

## Results by area

| # | Area | Result |
|---|------|--------|
| 1 | Home page (hero, sections, mobile) | ✅ Passed |
| 2 | Navbar + mobile hamburger | ✅ Passed |
| 3 | Portfolio (6 projects, filter, lightbox, quote form) | ✅ Passed |
| 4 | Kaamil Bot bilingual fallback | ✅ Passed |
| 5 | /login graceful message | ✅ Passed |
| 6 | /dashboard + /admin preview mode | ✅ Passed |

---

## 1. Home page
Hero headline reads **"Architectural Aluminium & Bespoke Interior Craftsmanship"** on the dark charcoal + gold theme with gradient hero, both CTAs, and remote Unsplash imagery loading fine. Scrolling revealed **Services** (4 cards), **Workshop** (with 15+/500+/100% stats), **Delivery/Experience** (3 steps), and **CTA** sections. Mobile viewport stacked cleanly single-column.

| Hero (desktop) | Sections render on scroll |
|---|---|
| ![hero](https://app.devin.ai/attachments/836b7bcc-4676-499f-ab39-ba555757f322/ss_29d7bafe.png) | ![sections](https://app.devin.ai/attachments/c70dcfea-74e2-41d9-bf01-ce746d9528a9/ss_a7145394.png) |

## 2. Navbar + mobile hamburger
Desktop "Portfolio" link routed to `/gallery`. On a narrow (mobile) viewport the desktop links collapse to a hamburger icon which opens a menu (Home, Portfolio, Services, Workshop, Client Portal, Call 063 6029456) and closes again via the X.

![mobile hamburger open](https://app.devin.ai/attachments/eb2616f2-9231-4f58-9da8-0f4f0c7c077c/ss_af1d2c2c.png)

## 3. Portfolio (primary flow)
6 sample projects render. Clicking **Windows** chip animated the grid down to the 2 windows-category items and highlighted the chip gold; **All Work** restored 6. Clicking a card opened a lightbox; **Request This Design** opened the Quote modal titled with the project name. Empty required fields were blocked by the browser ("Please fill out this field."). After filling Name + Phone, submit showed the **"Thank you."** success state. Confirmed `POST /api/lead → 200 {"ok":true,"stored":false}` (browser console + server log `[lead] captured (no DB configured)`).

| Windows filter (2 items) | Lightbox |
|---|---|
| ![filter](https://app.devin.ai/attachments/e85d4de9-3de7-46ce-93f2-92fa10f38ec0/ss_3d1ce120.png) | ![lightbox](https://app.devin.ai/attachments/0faf127a-859b-46ed-8470-1dd530789421/ss_21fa796d.png) |

| Required-field validation | Quote success |
|---|---|
| ![validation](https://app.devin.ai/attachments/b7d8b4ea-2d8b-4dbd-a06f-3fa26412dfa2/ss_b7367299.png) | ![thankyou](https://app.devin.ai/attachments/f7026d54-4dd3-42d7-9ed4-478c55b3ec4e/ss_c220dc02.png) |

## 4. Kaamil Bot
Floating gold chat button bottom-right opened the panel with bilingual greeting. Sending "Do you make aluminium windows?" returned the exact degraded/fallback reply: English ("…reach us on WhatsApp at **063 6029456**.") followed by Somali ("**Mahadsanid!** … Naga soo wac 063 6029456."). `POST /api/chat` returned `degraded:true`.

![bot reply](https://app.devin.ai/attachments/b2f1cb13-150d-4f29-abe2-6d4fade2f711/ss_23b62272.png)

## 5. /login graceful message
Sign-in form renders; toggle switches to "Create Your Account" (adds Full Name field) and back. Submitting credentials shows the amber message **"Authentication is not configured yet. Add your Supabase keys to enable sign-in."** — no navigation, no crash. This is expected in showcase mode.

![login message](https://app.devin.ai/attachments/568a7915-b9ee-4273-8c1c-7a53bf21a3bf/ss_21a61d20.png)

## 6. /dashboard + /admin preview mode
`/dashboard` shows **"Preview mode — connect Supabase to display live orders…"** banner with demo orders (KML-4A9F2C10 *in production*, KML-77B10E4A *delivered*). `/admin` shows **"Preview mode — … Actions below are disabled."** banner, the 6 sample gallery projects, and all action buttons (up/down/publish/delete) rendered with `disabled="true"`.

| Dashboard preview | Admin preview (disabled actions) |
|---|---|
| ![dashboard](https://app.devin.ai/attachments/d34c6067-d0d4-4d0a-b4b0-cc8ce546d522/ss_24f6f7d8.png) | ![admin](https://app.devin.ai/attachments/e1472652-c473-41f8-a23e-05e4bbd18323/ss_4d9ea595.png) |

---

## Notes / non-blocking observations
- **Console hydration warning on `/login`:** A React hydration-mismatch error appears in the console, but the diff shows it is caused by `devinid` / `devin-tagname` / `devin-hidden` attributes injected by the browser-automation tooling itself — **not** the app's code. Not a real app bug.
- **Next.js image `sizes` warning** (perf hint) and a `scroll-behavior: smooth` deprecation notice appear in the console — cosmetic dev warnings, not errors.
- Unsplash remote images loaded successfully (network to unsplash was not blocked in this environment).
