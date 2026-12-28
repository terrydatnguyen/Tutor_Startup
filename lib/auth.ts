// Server only.
import { randomBytes } from 'node:crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { cache } from 'react';
import { getDb } from './db';
import { hashPassword, verifyPassword } from './password';
import { sha256 } from './security';

const cookieName = 'dn_admin';
const sessionMs = 12 * 60 * 60 * 1000;
let dummyHash: Promise<string> | undefined;

export type Admin = { id: string; name: string; email: string };

export const getAdmin = cache(async (): Promise<Admin | null> => {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token) return null;
  const db = await getDb();
  const { rows } = await db.execute({
    sql: `SELECT a.id, a.name, a.email FROM sessions s JOIN admins a ON a.id = s.admin_id
          WHERE s.token_hash = ? AND s.expires_at > ?`,
    args: [sha256(token), Date.now()],
  });
  return rows.length ? { id: String(rows[0].id), name: String(rows[0].name), email: String(rows[0].email) } : null;
});

/** Call at the top of every admin page and action. A layout check alone does not protect actions. */
export async function requireAdmin(): Promise<Admin> {
  return (await getAdmin()) ?? redirect('/admin/login');
}

export async function signIn(email: string, password: string): Promise<boolean> {
  const db = await getDb();
  const { rows } = await db.execute({ sql: 'SELECT id, password_hash FROM admins WHERE email = ?', args: [email] });
  // Always do the slow comparison, so response time does not reveal which emails exist.
  dummyHash ??= hashPassword('no such account');
  const valid = await verifyPassword(password, rows.length ? String(rows[0].password_hash) : await dummyHash);
  if (!rows.length || !valid) return false;

  const token = randomBytes(32).toString('base64url');
  const expires = Date.now() + sessionMs;
  await db.batch(
    [
      { sql: 'DELETE FROM sessions WHERE expires_at < ?', args: [Date.now()] },
      { sql: 'INSERT INTO sessions (token_hash, admin_id, expires_at) VALUES (?, ?, ?)', args: [sha256(token), rows[0].id, expires] },
    ],
    'write',
  );
  (await cookies()).set(cookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    expires,
  });
  return true;
}

export async function signOut(): Promise<void> {
  const store = await cookies();
  const token = store.get(cookieName)?.value;
  if (token) await (await getDb()).execute({ sql: 'DELETE FROM sessions WHERE token_hash = ?', args: [sha256(token)] });
  store.delete(cookieName);
}
