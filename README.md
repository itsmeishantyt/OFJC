# Orient Flower Junior College website

The website of Orient Flower Junior College (OFJC), Biswanath Chariali: Astro 7, TypeScript (strict),
Tailwind CSS 4 and PostgreSQL, deployed on Vercel.

- Pages are static HTML except **Apply online**, **Contact** and **Application received**, which run on the server.
- Text and photos live in `src/content/`, so you can edit them without touching components.
- The online application and contact form save to PostgreSQL, and send emails through Resend once it is configured.

---

## 1. Setup

You need **Node.js 22.23+ or 24.x** (see `engines` in package.json) and **pnpm** (`npm i -g pnpm`).

```bash
pnpm install
cp .env.example .env        # then fill in the values (see below)
pnpm dev                    # http://localhost:4321
```

The pages work without a database. Submitting a form needs `DATABASE_URL`.

| Command                                           | What it does                                                                                                       |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `pnpm dev`                                        | Start the dev server                                                                                               |
| `pnpm build`                                      | Production build (static pages + Vercel functions)                                                                 |
| `pnpm check`                                      | TypeScript and Astro type-check                                                                                    |
| `pnpm lint`                                       | ESLint                                                                                                             |
| `pnpm format` / `pnpm format:check`               | Prettier                                                                                                           |
| `node scripts/screenshot.mjs /about 1440 out.png` | Full-page screenshot of the running dev server (uses your installed Edge; set `BROWSER_CHANNEL=chrome` for Chrome) |

> **Windows note:** `pnpm-workspace.yaml` sets `nodeLinker: hoisted`. Without it, the Vercel adapter
> needs symlink permission (Windows Developer Mode) to finish `pnpm build`.

## 2. Environment variables

All secrets are read from `.env` locally and from Vercel project settings in production. Never commit `.env`.

| Variable          | Required          | Purpose                                                                                                                    |
| ----------------- | ----------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`    | For forms         | Postgres connection string, e.g. `postgres://user:pass@host:5432/ofjc`. TLS is required automatically for non-local hosts. |
| `RESEND_API_KEY`  | For email         | API key from [resend.com](https://resend.com). If empty, emails are skipped and submissions are still saved.               |
| `MAIL_FROM`       | For email         | Verified sender, e.g. `OFJC Admissions <admissions@orientflower.in>`. The domain must be verified in Resend (DNS records). |
| `NOTIFY_EMAIL`    | For email         | The college inbox that receives new applications and contact messages.                                                     |
| `RATE_LIMIT_SALT` | Yes in production | Any long random string. Used to hash visitor IPs for rate limiting.                                                        |

## 3. Database

Any PostgreSQL 14+ works: Neon, Vercel Postgres, AWS RDS, or a self-hosted server.

```bash
psql "$DATABASE_URL" -f db/schema.sql
```

The script is idempotent, so running it again is safe. It creates:

| Table                   | Contents                                                                                                                                  |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `applications`          | One row per online application, with a reference like `OFJC-26-7K3Q9P` and a `status` column for the office to update                     |
| `application_documents` | Optional photo / mark-sheet uploads (≤ 0.5 MB and ≤ 2 MB)                                                                                 |
| `contact_messages`      | Contact form messages, with a `handled` flag                                                                                              |
| `submission_log`        | Salted IP hashes for rate limiting (3 applications per 30 min, 5 messages per 10 min, per visitor). Rows older than a day can be deleted. |

Useful queries:

```sql
-- newest applications
select reference, full_name, class_applied, stream, email, father_phone, created_at
from applications order by created_at desc limit 50;

-- export an uploaded mark sheet
select file_name, mime_type, data from application_documents where application_id = 1 and kind = 'marksheet';

-- tidy the rate-limit log
delete from submission_log where created_at < now() - interval '1 day';
```

## 4. Editing content (no code needed)

All content lives in **`src/content/`**:

- **YAML files** are lists, one entry per item.
- **Markdown files** are long text.

A typo or missing field stops `pnpm build` with a message naming the file and field, so a broken page is never published.

| To change…                                                                            | Edit                                                                                                           |
| ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Name, phones, email, address, social links, top-bar links, homepage stats, open house | `src/lib/site.ts`                                                                                              |
| Homepage headings and short copy                                                      | `src/content/data/sections.yaml`                                                                               |
| **Programs / streams** (subjects, rules)                                              | `src/content/programs/<id>.md` (`arts`, `science`, `commerce`, `foundation`)                                   |
| **Faculty**                                                                           | `src/content/data/faculty.yaml`                                                                                |
| Departments                                                                           | `src/content/data/departments.yaml`                                                                            |
| **News, events, notices**                                                             | `src/content/news/<slug>.md` (one file per item)                                                               |
| Fees, admission steps, important dates, FAQs, scholarships                            | `src/content/data/fees.yaml`, `admission-steps.yaml`, `important-dates.yaml`, `faqs.yaml`, `scholarships.yaml` |
| Gallery                                                                               | `src/content/data/gallery.yaml` (+ photos in `src/assets/photos/`)                                             |
| Leadership, mentors, alumni, past results                                             | `leadership.yaml`, `mentors.yaml`, `alumni.yaml`, `results.yaml`                                               |
| Long pages (history, vision, principal's message, privacy…)                           | `src/content/pages/*.md`                                                                                       |
| Downloadable PDFs                                                                     | `public/downloads/` (and `downloads` in `src/lib/site.ts`)                                                     |

### Add a news item

Create `src/content/news/annual-sports-2027.md`:

```md
---
title: Annual sports meet 2027
date: 2027-01-20
summary: Results and photos from this year's sports meet.
type: event # news | event | notice
featured: false # true shows it in yellow on the homepage
---

The annual sports meet was held on…
```

The three newest items appear on the homepage automatically.

### Add a teacher

Put the photo in `src/assets/people/faculty/`, then add to `src/content/data/faculty.yaml`:

```yaml
- id: rina-das
  name: Rina Das
  department: physics # must match an id in departments.yaml
  qualifications: M.Sc. (Physics), G.U.
  photo: ../../assets/people/faculty/rina-das.jpg # optional
  order: 14
```

For a new subject, first add the department to `departments.yaml`.

### Change a program

Edit `src/content/programs/science.md`. The `compulsory`, `electives` and `optionalNoClasses` lists drive
the program page and the subject choices on the online application. Remove `demo: true` once the content is confirmed.

### Placeholder (demo) content

Anything still awaiting real data is marked `demo: true` (content files) or `// DEMO` (code).
Find it all with:

```bash
grep -rn "demo: true\|DEMO" src
```

The list of open items is in [docs/content-inventory.md](docs/content-inventory.md#still-open).

## 5. Deploying to Vercel

1. Push the repository to GitHub, GitLab or Bitbucket.
2. In Vercel, choose **Add New → Project** and import the repo. Vercel detects Astro. Keep the defaults: install with `pnpm install`, build with `pnpm build`.
3. Under **Settings → Environment Variables**, add the variables from section 2 for Production (and Preview if wanted).
4. Run `db/schema.sql` once against the production database.
5. Deploy, then add the domain `www.orientflower.in` under **Settings → Domains**, and point the DNS records Vercel shows at it.
6. In Resend, verify the sending domain and set `MAIL_FROM`.

Old site addresses (`/admissions.php`, `/Faculty.php`, …) redirect permanently (301) to their new pages.
The map is in `astro.config.mjs` and documented in [docs/sitemap.md](docs/sitemap.md).

## 6. Project structure

```
src/
  actions/          Astro Actions: submitApplication, sendContactMessage
  assets/           Logo and photos (optimised at build time)
  components/
    ui/             Button, Badge, FormField, PhotoTile, PersonCard, FeeTable…
    sections/       Hero, StatsBar, Pathways, ApplicationForm, ContactForm…
    layout/         Header, Footer, Logo, Breadcrumbs, SubNav
  content/          All editable content (see section 4)
  content.config.ts Zod schemas for every collection
  layouts/          BaseLayout (SEO), PageLayout, ProsePageLayout
  lib/
    site.ts         Site-wide info: one source for name, contacts, nav
    schemas/        Zod schemas shared by browser and server
    server/         Postgres client, rate limit, Resend email + templates
    client/         Browser form helpers
  pages/            Routes
  scripts/          Client-side form logic
  styles/global.css Design tokens (Tailwind @theme)
db/schema.sql       PostgreSQL schema
docs/               Content inventory, sitemap, design system, progress
```

Design tokens and component specs: [docs/design-system.md](docs/design-system.md).
