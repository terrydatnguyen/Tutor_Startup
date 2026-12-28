// Server only.
import { createHash, createHmac } from 'node:crypto';
import { getDb } from './db.ts';

export const sha256 = (value: string) => createHash('sha256').update(value).digest('hex');

function secret(): string {
  const value = process.env.APP_SECRET;
  if (value && value.length >= 32) return value;
  if (process.env.NODE_ENV === 'production') throw new Error('APP_SECRET must be set to at least 32 characters.');
  return 'development-only-secret';
}

/** Keyed hash, so stored values cannot be reversed by guessing every IP address or email. */
export const keyedHash = (value: string) => createHmac('sha256', secret()).update(value).digest('hex');

/** Without a trusted proxy the forwarded address can be forged, so all such visitors share one bucket. */
export function clientIp(headers: Headers): string {
  if (process.env.VERCEL) return headers.get('x-real-ip') ?? 'unknown';
  if (process.env.TRUST_PROXY === '1') return headers.get('x-forwarded-for')?.split(',').at(-1)?.trim() ?? 'unknown';
  return 'direct';
}

/** Counts one hit and returns false once the limit for the window is exceeded. */
export async function allow(name: string, value: string, limit: number, windowMs: number): Promise<boolean> {
  const db = await getDb();
  const now = Date.now();
  const windowStart = Math.floor(now / windowMs);
  const [, hit] = await db.batch(
    [
      { sql: 'DELETE FROM rate_limits WHERE expires_at < ?', args: [now] },
      {
        sql: `INSERT INTO rate_limits (key, count, expires_at) VALUES (?, 1, ?)
              ON CONFLICT(key) DO UPDATE SET count = count + 1 RETURNING count`,
        args: [`${name}:${windowStart}:${keyedHash(value)}`, (windowStart + 1) * windowMs],
      },
    ],
    'write',
  );
  return Number(hit.rows[0].count) <= limit;
}
