# OFJC design system

Source of truth: the homepage template (1440 × 6962 px, desktop). Colours were sampled from the image's
pixels, and sizes were measured from the image at 1:1. Tokens are implemented in
[`src/styles/global.css`](../src/styles/global.css) (Tailwind v4 `@theme`). Components use only the
utilities those tokens generate.

> The template is rendered at 1440 px, with a 22 px scrollbar gutter on the right, so the viewport is ~1418 px.
> All horizontal measurements are taken from that viewport.

## 1. Colour

| Token            | Hex       | Used for (template)                                                                                                                      |
| ---------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `navy-950`       | `#0B0D3B` | Ink colour for all headings and dark text; hero, "Three pathways", CTA right panel, footer backgrounds; primary dark button              |
| `navy-900`       | `#161B5E` | Footer social chips, giant "OFJC" watermark                                                                                              |
| `navy-800`       | `#1C2470` | Large photo placeholders ("Aerial view", "Campus")                                                                                       |
| `navy-ghost`     | `#23254F` | Secondary "About OFJC" button on navy (≈ white 10% over navy)                                                                            |
| `royal-600`      | `#2A3A9E` | Science card, "Modern Labs" card, "Students"/"Library" tiles                                                                             |
| `royal-700`      | `#2A3490` | Hero illustration panel                                                                                                                  |
| `yellow-400`     | `#F7D117` | Top bar, primary buttons, highlights in hero headline, stat suffixes, Commerce card, "Established" tile, CTA left panel, footer headings |
| `red-600`        | `#D0202A` | Arts card, "Sports" tile, admissions pill, red rule under hero, quote highlight                                                          |
| `red-700`        | `#C81E24` | Small red eyebrow text on light backgrounds                                                                                              |
| `surface`        | `#F4F5F8` | Default light section background                                                                                                         |
| `white`          | `#FFFFFF` | Stats bar, "Latest from campus" section, white feature cards                                                                             |
| `surface-sunken` | `#EBECF1` | News cards on white                                                                                                                      |
| `line`           | `#E6E9F0` | Card borders, stats dividers                                                                                                             |
| `muted`          | `#474E7A` | Body copy and labels on light backgrounds                                                                                                |
| `on-dark-muted`  | `#D3D7F2` | Body copy on navy                                                                                                                        |

The template uses these five brand colours: navy, royal, yellow, red and white. They come straight from the
emblem (navy field, red rings, yellow ribbons, white lettering).

### Contrast (WCAG 2.2)

| Pair                            | Ratio    | Result                         |
| ------------------------------- | -------- | ------------------------------ |
| navy-950 on yellow-400          | 12.4 : 1 | AAA                            |
| white on red-600                | 5.35 : 1 | AA                             |
| red-700 on surface (small text) | 5.25 : 1 | AA                             |
| muted on surface                | 7.3 : 1  | AAA                            |
| muted on surface-sunken         | 6.75 : 1 | AA                             |
| on-dark-muted on navy-950       | 13.0 : 1 | AAA                            |
| white on royal-600              | 9.6 : 1  | AAA                            |
| navy-900 watermark on navy-950  | 1.19 : 1 | decorative only, `aria-hidden` |

The eyebrow text in the template measures `#C81E24`, which passes AA, so `red-700` is used for red text and `red-600` for fills.

## 2. Typography

| Role                                                          | Template face                                                                       | Chosen font                                                                   | Notes                                                                                                                       |
| ------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Display (headings, stats, stream names, card titles, buttons) | Heavy, semi-expanded grotesque with tight tracking (single-storey `g`, square dots) | **Archivo Variable** (Google Fonts / Fontsource), `wdth 112`, weights 700–900 | Closest match. The exact template font could not be identified. Self-hosted via `@fontsource-variable/archivo` (wdth axis). |
| Body (copy, nav, labels, footer)                              | Neo-grotesque                                                                       | **Inter Variable**                                                            | Self-hosted via `@fontsource-variable/inter`.                                                                               |

### Type scale (desktop px → token)

| Token                      | Size / line-height / tracking | Weight                                         | Template use                                                                 |
| -------------------------- | ----------------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------- |
| `text-display-xl`          | 88 / 0.96 / −0.035em          | Archivo 900, `wdth 104` (`font-width-semi`)    | Hero headline "Where serene learning…"                                       |
| `text-display-lg`          | 66 / 1.02 / −0.03em           | Archivo 800                                    | Section headings ("A calm campus…", "Latest from campus", testimonial quote) |
| `text-display-md`          | 60 / 1.0 / −0.03em            | Archivo 900, `wdth 100` on stream cards        | Stream names (Arts / Science / Commerce), "2004"                             |
| `text-stat`                | 64 / 1.0                      | Archivo 800                                    | "22+", "[X]%"                                                                |
| `text-title-lg`            | 32 / 1.1                      | Archivo 700                                    | "Experienced Faculty" (wide card)                                            |
| `text-title-md`            | 26 / 1.15                     | Archivo 700                                    | News card titles, "Every Saturday…"                                          |
| `text-title-sm`            | 24 / 1.1                      | Archivo 700                                    | Small feature cards ("AHSEC Curriculum")                                     |
| `text-body-lg`             | 20 / 1.55                     | Inter 400                                      | Hero lede                                                                    |
| `text-body`                | 18 / 1.7                      | Inter 400                                      | Section paragraphs                                                           |
| `text-body-sm`             | 16 / 1.5                      | Inter 400–600                                  | Card copy, nav (600), footer                                                 |
| `text-caption` + `eyebrow` | 14 / 1.4 / 0.18em uppercase   | Inter 700                                      | "ABOUT THE SCHOOL", "WHY OFJC"                                               |
| `text-micro`               | 13 / 1.4                      | Inter 600 / Archivo 900 (stream labels, 0.2em) | Date badges, legal line, "STREAM 01"                                         |

Headings scale fluidly with `clamp()` down to these minimums at 360 px: hero 52 px, section 40 px.

> **Calibrated in Phase 4.** First estimates (hero 96 px, h2 64 px) were checked against screenshots of the build and corrected to the values above, so line breaks match the template. Stream names use `wdth 100` so "Commerce" fits its card; the template clips it.

## 3. Spacing and layout

| Token            | Value                                                                            | Source                                                       |
| ---------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `container-site` | 1216 px content (+ gutters)                                                      | Content runs x = 101 → 1317 in a 1418 px viewport            |
| `gutter`         | clamp(20 px, 4vw, 32 px)                                                         | Side padding below the container width                       |
| `section`        | clamp(72 px, …, 120 px)                                                          | Vertical padding of each major section (measured 112–128 px) |
| `header`         | 72 px                                                                            | Main nav row                                                 |
| `topbar`         | 34 px                                                                            | Yellow utility bar                                           |
| Grid gap (cards) | 16 px (`gap-4`) for bento/why/gallery; 20 px (`gap-5`) for stream and news cards | Measured                                                     |
| Base spacing     | Tailwind 4 px scale                                                              | Only standard steps are used; no arbitrary values            |

**Breakpoints** (Tailwind defaults): `sm 640` · `md 768` · `lg 1024` · `xl 1280`. The design is authored mobile-first, and `lg` reproduces the template layout exactly.

### Section order (homepage)

1. Top bar (yellow): phone, email | Student Portal, Alumni, Mandatory Disclosure
2. Header (navy): logo + "OFJC / Orient Flower Senior Secondary School", nav, "Apply Now" (yellow)
3. Hero (navy + diagonal texture): eyebrow (red dot), 6-line headline (last 2 lines yellow), lede, 2 buttons; right: illustrated building in a yellow-outlined frame, "Admissions open" red pill, "Estd. 2004" white badge
4. Stats bar: white card overlapping the hero bottom by ~50 px, 4 columns with hairline dividers, red rule along the hero's bottom edge
5. About (surface): eyebrow, heading, paragraph, dark button | photo bento (tall navy, yellow "Established 2004", royal "Students")
6. Three pathways (navy): heading + right-aligned note; 3 stream cards (red / royal / yellow), 470 px tall
7. Why OFJC (surface): eyebrow, heading, 6-card bento (navy wide · white · royal / white · yellow · white)
8. Latest from campus (white): heading + "View all" outline button; 3 news cards (2 sunken, 1 yellow)
9. Testimonial (surface): large quote (with "genuinely cares." in red) + avatar, name, role
10. Admissions CTA: split panel (yellow left: badge, heading, 2 buttons | navy right: open house, office)
11. Gallery (surface): heading, bento (2 large navy/royal, 4 tiles royal/red/yellow/navy)
12. Footer (navy): logo, tagline, Sanskrit motto (yellow) | Explore | Contact | Follow chips; giant "OFJC" watermark; legal line

## 4. Radii

| Token            | Value | Used for                                                         |
| ---------------- | ----- | ---------------------------------------------------------------- |
| `rounded-badge`  | 6 px  | Date badges, "ADMISSIONS OPEN" label                             |
| `rounded-button` | 8 px  | All buttons                                                      |
| `rounded-card`   | 20 px | Stats bar, feature cards, news cards, gallery tiles, photo tiles |
| `rounded-panel`  | 24 px | Stream cards, admissions CTA panel, hero illustration frame      |
| `rounded-full`   | pill  | "Admissions open · 2026–27" pill, avatar                         |

## 5. Shadows

| Token          | Value                                   | Used for                                 |
| -------------- | --------------------------------------- | ---------------------------------------- |
| `shadow-float` | `0 24px 48px -16px rgb(11 13 59 / .18)` | Stats bar                                |
| `shadow-pop`   | `0 18px 40px -12px rgb(0 0 0 / .35)`    | "Estd. 2004" badge over the illustration |

Cards are otherwise flat: they are separated by fill colour, or by a 1 px `line` border on white.

## 6. Texture

`texture-stripes`: 1 px diagonal hairlines at 135°, white at 4% opacity, every 15 px. Used on the hero background and every photo placeholder tile, as in the template.

## 7. Components

### Buttons (`ui/Button.astro`, `variant` × `size`)

| Variant      | Fill / text / border                   | Template instance                               |
| ------------ | -------------------------------------- | ----------------------------------------------- |
| `primary`    | yellow-400 / navy-950                  | "Apply Now", "Apply for 2026–27 →"              |
| `dark`       | navy-950 / white                       | "Learn more about our story →", "Start Enquiry" |
| `ghost-dark` | navy-ghost / white / 1 px white 20%    | "About OFJC" (on navy)                          |
| `outline`    | transparent / navy-950 / 1 px navy-950 | "View all →", "Talk to Admissions" (on yellow)  |

| Size | Height / padding / type           |
| ---- | --------------------------------- |
| `md` | 44 px / 24 px / Archivo 700 16 px |
| `lg` | 60 px / 32 px / Archivo 700 18 px |

The trailing "→" is part of the template, so it's kept as an `aria-hidden` icon.

### Other components

- **Badge**: `date` (navy fill, white 13 px semibold, radius 6, 4 × 12 padding); `pill` (red fill, white 14 px Archivo 700, full radius); `label` (navy fill, white micro uppercase, radius 6).
- **Eyebrow**: 14 px Inter 700, 0.18em tracking, red-700 (light bg) or yellow-400 (navy bg); optional 8 px red dot (hero).
- **SectionHeading**: optional eyebrow + `h2` `text-display-lg` (max ~14 words per line), optional right-side action slot.
- **StatItem**: Archivo stat number with a yellow suffix (`+` or `%`) and a muted 16 px label; 4-up with 1 px `line` dividers.
- **StreamCard**: 470 px min-height, `rounded-panel`, 36 px padding; label top-left (Archivo 900 micro, 0.2em); name, subjects and "Explore →" bottom-aligned; colour variants red / royal / yellow (yellow takes navy text).
- **FeatureCard**: `rounded-card`, 32 px padding, 24 px line icon (Lucide-style, 1.75 stroke); variants navy / white (1 px line border) / royal / yellow; `wide` spans 2 columns with `text-title-lg`.
- **NewsCard**: `rounded-card`, 32 px padding, date badge, `text-title-md` title, muted summary; variants sunken / yellow (featured).
- **PhotoTile**: `rounded-card` placeholder with texture and a bottom-left white caption; real `<Image>` once photos are supplied.
- **Testimonial**: quote in `text-display-lg` with highlighted phrase in red, 88 px circular avatar, name (Archivo 700 20 px) and role.
- **CtaSplit**: 2-column `rounded-panel` with `overflow-hidden`; stacks on mobile.
- **Header**: yellow top bar (13 px Inter 600, navy) + navy nav row; active link yellow; links 16 px Inter 600 white; mobile uses a disclosure menu button (the only JS).
- **Footer**: 4 columns (brand 1.2fr, Explore, Contact, Follow); headings yellow Archivo 700 16 px; links on-dark-muted; 44 px square social chips (navy-900, radius 8); watermark Archivo 900 ~180 px navy-900; 1 px royal hairline; legal row 13 px.

## 8. Interaction and motion

- Hover: buttons darken or brighten their fill by one step; cards don't lift (the template has none).
- Focus: 3 px yellow outline, 2 px offset, on every interactive element.
- Motion: none on scroll. A single short fade-in for the hero illustration, which is disabled under `prefers-reduced-motion`.

## 9. Assets

- **Logo**: the supplied emblem PNG, used in a circular crop in the header (56 px) and footer (84 px).
- **Hero illustration**: a flat SVG building (white columns, red roof with yellow flower, sun, trees). This will be rebuilt as inline SVG from the template.
- **Icons**: Lucide (`user`, `book-open`, `flask-conical`, `trophy`, `shield-check`, `sprout`) via `astro-icon` or inline SVG.
