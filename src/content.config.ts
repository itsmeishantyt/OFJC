/**
 * Content collections. Everything editable without touching components lives
 * in src/content/ (Markdown for long-form, YAML for lists). Schemas are strict:
 * a typo in a content file fails the build with a clear message.
 */
import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const yaml = (name: string) => file(`src/content/data/${name}.yaml`);

/** `demo: true` marks placeholder content agreed with the client. */
const demo = z.boolean().default(false);
const brandColor = z.enum(['red', 'royal', 'yellow', 'navy']);

const programs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/programs' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    classes: z.string(),
    board: z.string(),
    color: brandColor,
    cardLabel: z.string(),
    cardBlurb: z.string(),
    description: z.string().max(170),
    compulsory: z.array(z.string()),
    electives: z.array(z.string()),
    /** Subjects students may opt for but which are not taught in college. */
    optionalNoClasses: z.array(z.string()).default([]),
    subjectRule: z.string().optional(),
    demo,
  }),
});

const departments = defineCollection({
  loader: yaml('departments'),
  schema: z.object({
    name: z.string(),
    order: z.number(),
    programs: z.array(reference('programs')),
  }),
});

const faculty = defineCollection({
  loader: yaml('faculty'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      department: reference('departments'),
      qualifications: z.string(),
      role: z.string().optional(),
      photo: image().optional(),
      order: z.number().default(100),
    }),
});

const leadership = defineCollection({
  loader: yaml('leadership'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      credentials: z.array(z.string()),
      group: z.enum(['principal', 'office', 'governing-body']),
      photo: image().optional(),
      order: z.number(),
    }),
});

const mentors = defineCollection({
  loader: yaml('mentors'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      affiliation: z.array(z.string()),
      summary: z.string(),
      quote: z.string(),
      quoteBy: z.string(),
      photo: image().optional(),
      order: z.number(),
    }),
});

const alumni = defineCollection({
  loader: yaml('alumni'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      position: z.string(),
      bio: z.string(),
      photo: image().optional(),
      order: z.number(),
    }),
});

const results = defineCollection({
  loader: yaml('results'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      year: z.number(),
      stream: z.enum(['Arts', 'Science', 'Commerce']),
      percentage: z.number().min(0).max(100),
      photo: image().optional(),
    }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    type: z.enum(['news', 'event', 'notice']).default('news'),
    featured: z.boolean().default(false),
    eventDate: z.coerce.date().optional(),
    demo,
  }),
});

const testimonials = defineCollection({
  loader: yaml('testimonials'),
  schema: ({ image }) =>
    z.object({
      quote: z.string(),
      /** Phrase inside `quote` rendered in red, as in the template. */
      highlight: z.string().optional(),
      name: z.string(),
      role: z.string(),
      photo: image().optional(),
      demo,
    }),
});

const faqs = defineCollection({
  loader: yaml('faqs'),
  schema: z.object({
    question: z.string(),
    answer: z.string(),
    category: z.enum(['admissions', 'fees', 'hostel', 'general']),
    order: z.number(),
  }),
});

const gallery = defineCollection({
  loader: yaml('gallery'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      alt: z.string(),
      category: z.enum(['campus', 'events', 'tours', 'hostel', 'students']),
      image: image().optional(),
      /** Colour of the placeholder tile when no photo exists yet. */
      tone: brandColor.default('navy'),
      /** Which part of the photo to keep when cropped into a tile. */
      position: z.enum(['top', 'center', 'bottom']).default('center'),
      order: z.number(),
    }),
});

const magazine = defineCollection({
  loader: yaml('magazine'),
  schema: ({ image }) =>
    z.object({ session: z.string(), issue: z.string(), cover: image() }),
});

const awards = defineCollection({
  loader: yaml('awards'),
  schema: ({ image }) =>
    z.object({
      year: z.number(),
      recipient: z.string(),
      citation: z.string(),
      images: z.array(z.object({ src: image(), alt: z.string() })),
    }),
});

const facilities = defineCollection({
  loader: yaml('facilities'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      details: z.array(z.string()).default([]),
      image: image().optional(),
      tone: brandColor.default('royal'),
      href: z.string().optional(),
      order: z.number(),
      demo,
    }),
});

const services = defineCollection({
  loader: yaml('services'),
  schema: z.object({ title: z.string(), body: z.string(), order: z.number() }),
});

const highlights = defineCollection({
  loader: yaml('highlights'),
  schema: z.object({
    title: z.string(),
    body: z.string(),
    icon: z.enum(['user', 'book', 'flask', 'trophy', 'shield', 'sprout']),
    tone: z.enum(['navy', 'white', 'royal', 'yellow']),
    wide: z.boolean().default(false),
    order: z.number(),
    demo,
  }),
});

const admissionSteps = defineCollection({
  loader: yaml('admission-steps'),
  schema: z.object({ title: z.string(), body: z.string(), order: z.number() }),
});

const importantDates = defineCollection({
  loader: yaml('important-dates'),
  schema: z.object({ label: z.string(), date: z.string(), order: z.number(), demo }),
});

const fees = defineCollection({
  loader: yaml('fees'),
  schema: z.object({
    title: z.string(),
    session: z.string(),
    order: z.number(),
    lines: z.array(z.object({ label: z.string(), amount: z.number() })),
    total: z.number().optional(),
    instalments: z.array(z.object({ label: z.string(), amount: z.number() })).default([]),
    notes: z.array(z.string()).default([]),
  }),
});

const scholarships = defineCollection({
  loader: yaml('scholarships'),
  schema: z.object({
    title: z.string(),
    category: z.string(),
    seats: z.string(),
    duration: z.string(),
    note: z.string().optional(),
    order: z.number(),
  }),
});

const link = z.object({ label: z.string(), href: z.string() });

/** Short copy blocks for page sections (homepage and section intros). */
const sections = defineCollection({
  loader: yaml('sections'),
  schema: z.object({
    eyebrow: z.string().optional(),
    title: z.string(),
    /** Trailing part of the title shown in the accent colour (template style). */
    accent: z.string().optional(),
    body: z.string().optional(),
    notes: z.array(z.string()).default([]),
    primary: link.optional(),
    secondary: link.optional(),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    updated: z.coerce.date().optional(),
    demo,
  }),
});

export const collections = {
  programs,
  departments,
  faculty,
  leadership,
  mentors,
  alumni,
  results,
  news,
  testimonials,
  faqs,
  gallery,
  magazine,
  awards,
  facilities,
  services,
  highlights,
  admissionSteps,
  importantDates,
  fees,
  scholarships,
  sections,
  pages,
};
