import { z } from 'astro/zod';
import { email, optionalPhone, optionalText, text } from './fields';

export const contactSchema = z.object({
  firstName: text('your first name', 60),
  lastName: optionalText(60),
  email: email(),
  phone: optionalPhone(),
  message: text('your message', 2000).refine(
    (m) => m.length >= 10,
    'Tell us a little more (at least 10 characters)',
  ),
  /** Honeypot: hidden from people; bots fill it in. */
  website: z.string().optional(),
});

export type ContactMessage = z.infer<typeof contactSchema>;
