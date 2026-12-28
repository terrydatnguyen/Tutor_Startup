// Server only. Uses node modules and must never be imported by a client component.
import { mkdirSync } from 'node:fs';
import { createClient, type Client } from '@libsql/client';
import { migrations } from './schema.ts';

let ready: Promise<Client> | undefined;

async function connect(): Promise<Client> {
  let url = process.env.DATABASE_URL;
  if (!url) {
    // A file database on a serverless host is wiped between requests, which would silently lose registrations.
    if (process.env.VERCEL) throw new Error('DATABASE_URL is required on Vercel.');
    mkdirSync('data', { recursive: true });
    url = 'file:data/dn-academy.db';
  }
  const client = createClient({ url, authToken: process.env.DATABASE_AUTH_TOKEN || undefined });
  if (url.startsWith('file:')) {
    await client.execute('PRAGMA journal_mode = WAL');
    await client.execute('PRAGMA busy_timeout = 5000');
  }
  await client.execute('CREATE TABLE IF NOT EXISTS schema_version (version INTEGER PRIMARY KEY)');
  const current = Number((await client.execute('SELECT COALESCE(MAX(version), 0) AS v FROM schema_version')).rows[0].v);
  for (let version = current + 1; version <= migrations.length; version++) {
    try {
      await client.batch(
        [{ sql: 'INSERT INTO schema_version (version) VALUES (?)', args: [version] }, ...migrations[version - 1]],
        'write',
      );
    } catch (error) {
      // Another server instance may have applied this version first; anything else is a real failure.
      const applied = await client.execute({ sql: 'SELECT 1 FROM schema_version WHERE version = ?', args: [version] });
      if (!applied.rows.length) throw error;
    }
  }
  return client;
}

export function getDb(): Promise<Client> {
  ready ??= connect().catch((error) => {
    ready = undefined;
    throw error;
  });
  return ready;
}
