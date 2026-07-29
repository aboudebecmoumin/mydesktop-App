# Test Plan — Kaamil Interior Decor (showcase mode, no env vars)

App: http://localhost:3001 (dev server). Showcase mode: Supabase/OpenAI clients return null → sample data + canned responses.

Evidence basis: chat fallback route.ts L42-52 (degraded reply w/ phone 063 6029456, bilingual);
lead route.ts L29-34 ({ok:true, stored:false}); QuoteModal L69-76 ("Thank you." success);
GalleryExplorer (6 items, filter chips, lightbox, "Request This Design"); Hero L42-44 headline;
login page L25-30 ("Authentication is not configured yet"); dashboard/admin demo banners
("Preview mode —"); AdminDashboard L232-259 disabled IconBtns in demo.

## Test 1 — Home page (desktop + mobile)
1. Open `/`. PASS: hero headline reads "Architectural Aluminium & Bespoke Interior Craftsmanship"; dark charcoal + gold theme; two CTA buttons ("Explore the Portfolio", "Complimentary Design & On-Site Consultation").
2. Scroll down. PASS: Services, Workshop, Delivery, CTA sections render with content (Framer reveals become visible after scroll). FAIL if any section empty/blank or console errors.
3. Resize to mobile (~390px). PASS: layout stacks single-column, no horizontal overflow.

## Test 2 — Navbar + mobile hamburger
1. Desktop: click "Portfolio" nav link → navigates to `/gallery`. PASS.
2. Mobile viewport: click hamburger icon → menu opens showing nav links; click again/close → menu closes. FAIL if menu never appears or won't close.

## Test 3 — Portfolio gallery (primary flow)
1. Open `/gallery`. PASS: exactly 6 project cards render with images.
2. Click "Windows" chip. PASS: grid animates and shows only Windows-category items (fewer than 6); chip highlighted gold. Click "All Work" → back to 6.
3. Click a project card → lightbox opens with larger image + title + "Request This Design" button. PASS.
4. Click "Request This Design" → Quote modal opens with project title as heading.
5. Submit with empty required fields → browser blocks (name/phone required). Then fill Full Name + Phone, click "Submit Request". PASS: success state shows "Thank you." + consultation message. Network: POST /api/lead → 200 `{ok:true, stored:false}`.

## Test 4 — Kaamil Bot
1. Click floating gold chat button bottom-right → chat panel opens with greeting.
2. Type a message, send. PASS: assistant reply is the bilingual fallback containing phone "063 6029456" and Somali text "Mahadsanid". Network: POST /api/chat → 200 `degraded:true`.

## Test 5 — /login graceful message
1. Open `/login`. PASS: sign-in form renders; toggle link switches to "Create Your Account".
2. Enter email+password, click Sign In. PASS: amber error text "Authentication is not configured yet. Add your Supabase keys to enable sign-in." No navigation, no crash.

## Test 6 — /dashboard + /admin preview mode
1. Open `/dashboard`. PASS: "Preview mode — connect Supabase..." banner; demo orders (KML-4A9F2C10 etc.) visible under Orders tab. No error.
2. Open `/admin`. PASS: "Preview mode — ... Actions below are disabled." banner; gallery list shows the 6 sample projects; action buttons (up/down/eye/trash) are disabled (greyed, not clickable).
