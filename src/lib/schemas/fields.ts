/**
 * Reusable Zod field builders with plain-language messages.
 * Shared by the browser (step validation) and the server (Astro Actions).
 *
 * Astro passes empty form fields as `null`, and an empty file input as a
 * zero-byte File; optional builders normalise both to `undefined`.
 */
import { z } from 'astro/zod';

const isMissing = (input: unknown) => input === undefined || input === null || input === '';

const blankToUndefined = (v: unknown) => {
  if (typeof v === 'string') return v.trim() === '' ? undefined : v.trim();
  if (v instanceof File && v.size === 0) return undefined;
  return v ?? undefined;
};

/** Required text. `what` completes "Enter …". */
export const text = (what: string, max = 120) =>
  z
    .string({ error: (iss) => (isMissing(iss.input) ? `Enter ${what}` : `Check ${what}`) })
    .trim()
    .min(1, `Enter ${what}`)
    .max(max, `Keep ${what} under ${max} characters`);

export const optionalText = (max = 120) =>
  z.preprocess(
    blankToUndefined,
    z.string().max(max, `Keep this under ${max} characters`).optional(),
  );

/** Required choice from a fixed list. `what` completes "Choose …". */
export const choice = <const T extends readonly [string, ...string[]]>(values: T, what: string) =>
  z.enum(values, { error: () => `Choose ${what}` });

const PHONE = /^(?:\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/;
const PHONE_MESSAGE = 'Enter a 10-digit Indian mobile number, e.g. 94351 83808';
export const normalisePhone = (v: string) => `+91${v.replace(/\D/g, '').slice(-10)}`;

export const optionalPhone = () =>
  z.preprocess(
    blankToUndefined,
    z.string().regex(PHONE, PHONE_MESSAGE).transform(normalisePhone).optional(),
  );

export const email = () =>
  z.email({
    error: (iss) =>
      isMissing(iss.input)
        ? 'Enter an email address'
        : 'Enter an email address like name@example.com',
  });

/** A ticked checkbox. */
export const mustAccept = (message: string) => z.boolean().refine((v) => v === true, { message });

const MB = 1024 * 1024;

/** Optional upload with size and type limits. */
export const optionalFile = (maxMb: number, types: string[], label: string) =>
  z.preprocess(
    blankToUndefined,
    z
      .file({ error: () => `Attach ${label.toLowerCase()} as a file` })
      .max(
        maxMb * MB,
        `${label} must be ${maxMb < 1 ? `${maxMb * 1000} KB` : `${maxMb} MB`} or smaller`,
      )
      .mime(
        types,
        `${label} must be ${types.map((t) => t.split('/')[1]?.toUpperCase()).join(', ')}`,
      )
      .optional(),
  );
