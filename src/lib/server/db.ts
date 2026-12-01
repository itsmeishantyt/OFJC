/**
 * PostgreSQL client (server only). One pooled connection set per serverless
 * instance; created lazily so builds don't need DATABASE_URL.
 */
import { DATABASE_URL } from 'astro:env/server';
import postgres from 'postgres';

let client: postgres.Sql | undefined;

export function db(): postgres.Sql {
  if (!DATABASE_URL) {
    throw new Error(
      'DATABASE_URL is not set. Copy .env.example to .env and add your Postgres connection string.',
    );
  }
  client ??= postgres(DATABASE_URL, {
    max: 3,
    idle_timeout: 20,
    connect_timeout: 10,
    // Most hosted Postgres providers require TLS; local databases usually don't.
    ssl: /localhost|127\.0\.0\.1/.test(DATABASE_URL) ? false : 'require',
  });
  return client;
}
