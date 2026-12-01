# Progress

## Phase 1: Audit ✅
- [x] Crawl orientflower.in: 33 URLs (30 OK, 3 news details HTTP 500, 1 linked page 404)
- [x] Extract the 4 downloadable PDFs (admission form, hostel form, fee structures)
- [x] `docs/content-inventory.md`, including the "Needs input" list (32 items)
- [x] `docs/sitemap.md` with the old → new redirect map

## Phase 2: Design system ✅ (awaiting approval)
- [x] Sample template colours and measure type, spacing and radii
- [x] `docs/design-system.md`
- [x] Fonts chosen: Archivo Variable (wdth 112) for display, Inter Variable for body; self-hosted
- [x] Tokens implemented in `src/styles/global.css` (Tailwind v4 `@theme`)
- [x] Astro 7 + Tailwind 4 + TypeScript strict scaffolded with pnpm; build passes
- [x] Temporary token preview at `/`
- [ ] **Client approval of sitemap, Needs input answers and tokens**

## Phase 3: Build
- [ ] ESLint + Prettier
- [ ] Site config (`src/lib/site.ts`)
- [ ] Content collections and Zod schemas (programs, departments, faculty, news, testimonials, FAQs, gallery, mentors, alumni, results)
- [ ] UI components
- [ ] Layout: Header, Footer, Nav, Breadcrumbs, BaseLayout (SEO), PageLayout
- [ ] Home page sections (1:1 with template)
- [ ] Inner pages per sitemap
- [ ] Contact form (Astro Actions, Zod, Postgres, Resend, honeypot, rate limit)
- [ ] Multi-step application form + SQL schema + emails
- [ ] Redirects, sitemap.xml, robots.txt

## Phase 4: Verify
- [ ] build / lint / type-check clean
- [ ] Visual comparison against the template
- [ ] Inventory coverage check
- [ ] Lighthouse 90+
- [ ] README
