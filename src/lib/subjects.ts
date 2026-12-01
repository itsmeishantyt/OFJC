import { getCollection } from 'astro:content';
import { STREAMS } from '@/lib/schemas/application';

export type Stream = (typeof STREAMS)[number];

/** English and the MIL / Alternative English slot are chosen separately on the form. */
const isLanguageSlot = (subject: string) => /^(English|Alternative English)/.test(subject);

/**
 * Subjects a Class XI student may pick for the remaining four slots, per stream,
 * derived from src/content/programs so the form never drifts from the content.
 */
export async function getElectiveOptions(): Promise<Record<Stream, string[]>> {
  const programs = await getCollection('programs', (p) =>
    (STREAMS as readonly string[]).includes(p.id),
  );
  const ordered = STREAMS.flatMap((s) => programs.filter((p) => p.id === s));
  const entries = ordered.map((p) => [
    p.id,
    [
      ...p.data.compulsory.filter((s) => !isLanguageSlot(s)),
      ...p.data.electives,
      ...p.data.optionalNoClasses,
    ],
  ]);
  return Object.fromEntries(entries) as Record<Stream, string[]>;
}
