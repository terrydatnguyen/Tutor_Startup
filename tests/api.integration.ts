// Runs the built site with a temporary database. Run `npm run build` first, then `npm run test:api`.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { createClient } from '@libsql/client';

const port = 3197;
const base = `http://localhost:${port}`;
const folder = mkdtempSync(join(tmpdir(), 'dn-test-'));
const url = `file:${join(folder, 'test.db').replaceAll('\\', '/')}`;
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', String(port)], {
  env: { ...process.env, DATABASE_URL: url, DATABASE_AUTH_TOKEN: '', APP_SECRET: 'x'.repeat(40), VERCEL: '', TRUST_PROXY: '', RESEND_API_KEY: '', SHEETS_WEBHOOK_URL: '' },
  stdio: 'ignore',
});

before(async () => {
  for (let attempt = 0; attempt < 60; attempt++) {
    if (await fetch(`${base}/robots.txt`).then((r) => r.ok, () => false)) return;
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error('The site did not start.');
});
after(async () => {
  const stopped = new Promise((resolve) => server.once('exit', resolve));
  server.kill();
  await stopped;
  // Windows can hold the database file for a while after the server stops. A leftover temporary folder is not a failed test.
  try { rmSync(folder, { recursive: true, force: true, maxRetries: 12, retryDelay: 200 }); } catch (error) { console.warn(`Could not remove ${folder}: ${(error as Error).message}`); }
});

const lead = { registrant: 'parent', name: 'Kiểm thử', phone: '0901234567', grade: '8', curriculum: 'moet', subjects: ['math', 'physics'], consent: true };
const send = (body: object, headers: Record<string, string> = {}) =>
  fetch(`${base}/api/consultations`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: base, ...headers },
    body: JSON.stringify({ lead, submissionId: randomUUID(), elapsedMs: 9000, website: '', lang: 'vi', ...body }),
  });
async function count() {
  const db = createClient({ url });
  const { rows } = await db.execute('SELECT COUNT(*) AS n FROM leads');
  db.close();
  return Number(rows[0].n);
}

test('registrations are saved exactly once and bad ones are refused', async () => {
  const submissionId = randomUUID();
  assert.equal((await send({ submissionId })).status, 201);
  assert.equal((await send({ submissionId })).status, 200, 'retry with the same id');
  assert.equal((await send({})).status, 200, 'same content again');
  assert.equal(await count(), 1);

  const simultaneous = randomUUID();
  const other = { ...lead, phone: '0907654321' };
  const replies = await Promise.all([1, 2, 3].map(() => send({ lead: other, submissionId: simultaneous })));
  assert.deepEqual(replies.map((r) => r.status).sort(), [200, 200, 201]);
  assert.equal(await count(), 2);

  const invalid = await send({ lead: { ...lead, phone: '1' } });
  assert.equal(invalid.status, 422);
  assert.deepEqual((await invalid.json()).fields, { phone: 'phone' });
  assert.equal((await send({ website: 'spam' })).status, 400);
  assert.equal((await send({ elapsedMs: 100 })).status, 400);
  assert.equal((await send({}, { origin: 'https://evil.example' })).status, 403);
  assert.equal((await send({ lead: { ...lead, note: 'a'.repeat(30_000) } })).status, 413);
  assert.equal(await count(), 2);
});

test('one phone number cannot flood the list', async () => {
  const phone = '0933333333';
  const statuses = [];
  for (let n = 0; n < 8; n++) statuses.push((await send({ lead: { ...lead, phone, name: `Người ${n}` } })).status);
  assert.deepEqual(statuses, [201, 201, 201, 201, 201, 201, 429, 429]);
});

test('admin pages and the export are closed to visitors', async () => {
  for (const path of ['/admin', '/admin/leads', '/admin/leads/some-id']) {
    const response = await fetch(base + path, { redirect: 'manual' });
    assert.equal(response.status, 307, path);
    assert.equal(new URL(response.headers.get('location')!, base).pathname, '/admin/login');
  }
  assert.equal((await fetch(`${base}/admin/export`)).status, 401);
  assert.equal((await fetch(`${base}/admin/leads`, { headers: { cookie: 'dn_admin=forged' }, redirect: 'manual' })).status, 307);
});

test('founder contact details are published only when allowed', async () => {
  // Uses the values from .env.local, the same ones the build read.
  const hidden = ['DAT', 'NGUYEN'].filter((key) => process.env[`CONTACT_${key}_PUBLIC`] !== '1')
    .flatMap((key) => [process.env[`CONTACT_${key}_PHONE`], process.env[`CONTACT_${key}_EMAIL`]])
    .filter((value): value is string => Boolean(value));
  for (const path of ['/', '/lien-he', '/en/contact', '/doi-ngu-gia-su/nguyen-tan-dat']) {
    const html = await (await fetch(base + path)).text();
    for (const value of hidden) assert.ok(!html.includes(value), `${path} shows a hidden contact detail`);
  }
});
