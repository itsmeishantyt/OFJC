/**
 * Database-backed rate limit: works across serverless instances.
 * IPs are stored only as a salted SHA-256 hash.
 */
import { createHash } from 'node:crypto';
import { RATE_LIMIT_SALT } from 'astro:env/server';
import { ActionError } from 'astro:actions';
import { db } from './db';

const LIMITS = {
  contact: { max: 5, windowMinutes: 10 },
  application: { max: 3, windowMinutes: 30 },
} as const;

export type LimitedForm = keyof typeof LIMITS;

export const hashIp = (ip: string) =>
  createHash('sha256').update(`${RATE_LIMIT_SALT}:${ip}`).digest('hex');

/** Records the attempt and throws TOO_MANY_REQUESTS when the limit is exceeded. */
export async function enforceRateLimit(form: LimitedForm, ip: string) {
  const { max, windowMinutes } = LIMITS[form];
  const ipHash = hashIp(ip || 'unknown');
  const sql = db();

  const [{ count }] = await sql<[{ count: number }]>`
    select count(*)::int as count from submission_log
    where form = ${form} and ip_hash = ${ipHash}
      and created_at > now() - make_interval(mins => ${windowMinutes})
  `;
  await sql`insert into submission_log (form, ip_hash) values (${form}, ${ipHash})`;

  if (count >= max) {
    throw new ActionError({
      code: 'TOO_MANY_REQUESTS',
      message: `Too many attempts. Please wait ${windowMinutes} minutes, or call the college office.`,
    });
  }
}
