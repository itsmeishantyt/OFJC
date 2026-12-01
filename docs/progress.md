# Progress

## Phase 1: Audit ✅

- [x] Crawl orientflower.in: 33 URLs (30 OK, 3 news details HTTP 500, 1 linked page 404)
- [x] Extract the 4 downloadable PDFs (admission form, hostel form, fee structures)
- [x] `docs/content-inventory.md`, with the Needs input list updated from the client's answers (2026-12-02)
- [x] `docs/sitemap.md` with the old → new redirect map

## Phase 2: Design system ✅ (approved)

- [x] Template colours sampled; type, spacing and radii measured
- [x] `docs/design-system.md` (type values calibrated in Phase 4)
- [x] Tokens in `src/styles/global.css` (Tailwind 4 `@theme`)

## Phase 3: Build ✅

- [x] ESLint 10 (flat config) + Prettier (astro + tailwind plugins), pnpm
- [x] Site config: `src/lib/site.ts`
- [x] 22 content collections with Zod schemas; real content migrated; placeholders flagged `demo: true`
- [x] Old-site photos reused (cropped, optimised); missing photos use branded placeholder tiles
- [x] UI / section / layout components
- [x] Homepage reproduced from the template
- [x] Inner pages: About (4), Academics (index, 4 programs, departments, faculty, examinations, results), Admissions (index, scholarships, apply, success), Facilities (2), Student Life (5), Gallery, News (index + detail), Alumni, Contact, Privacy, Terms, Mandatory Disclosure, 404
- [x] Contact form: Astro Action + Zod + Postgres + Resend + honeypot + DB-backed rate limit
- [x] Multi-step application form: shared Zod schema (client + server), progress indicator, review step, optional uploads, success page with reference, confirmation + notification emails; works without JavaScript
- [x] `db/schema.sql`
- [x] 301 redirects from every old `.php` URL, `sitemap-index.xml`, `robots.txt`, Open Graph, JSON-LD (organisation, breadcrumbs, FAQ)

## Phase 4: Verify

- [x] `pnpm check`: 0 errors, 0 warnings
- [x] `pnpm lint`: clean
- [x] `pnpm format:check`: clean
- [x] `pnpm build`: passes
- [x] Homepage compared with the template at 1418 px; hero size, heading widths, illustration position and photo crops corrected
- [x] Mobile (390 px) check of the homepage
- [x] End-to-end tests against a throwaway local PostgreSQL 18:
  - application validation per step
  - stream-filtered subjects and the 4-elective / Commerce rules
  - submission with photo upload stored in the DB
  - success page
  - contact form validation and save
  - honeypot (bot sees success, nothing stored)
  - emails skipped cleanly without Resend keys
- [x] Inventory coverage: every old page maps to a new page (see sitemap); the Cells pages are pending content
- [ ] **Lighthouse run.** Blocked in this environment (downloading the Lighthouse CLI was not permitted). Measured instead:
  - content pages ship no JS bundle besides a tiny inline menu script
  - CSS is 9 KB gzipped
  - fonts are preloaded and images are WebP with `srcset`
  - forms load ~25 KB gzipped of validation code
  - **To do:** run Lighthouse in Chrome DevTools on the Vercel preview.
- [x] README

## Waiting on the client

- [ ] **Email addresses** for `MAIL_FROM` / `NOTIFY_EMAIL` and DNS access for the Resend domain ⏰ _remind the client_
- [ ] Production PostgreSQL connection string
- [ ] Items marked `[INSERT HERE]` in `docs/content-inventory.md`
