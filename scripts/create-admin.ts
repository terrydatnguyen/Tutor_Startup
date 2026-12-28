// Creates an admin account, or resets the password of an existing one.
// Usage: npm run admin:create -- email@example.com "Full name"
import { randomUUID } from 'node:crypto';
import { getDb } from '../lib/db.ts';
import { hashPassword } from '../lib/password.ts';

const [rawEmail, name] = process.argv.slice(2);
const email = rawEmail?.trim().toLowerCase();
if (!email || !name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  console.error('Cách dùng: npm run admin:create -- email@example.com "Họ và tên"');
  process.exit(1);
}

/** Reads a line without showing it when run in a terminal; also accepts piped input. */
const piped: string[] = [];
async function readSecret(label: string): Promise<string> {
  const { stdin, stdout } = process;
  if (!stdin.isTTY) {
    if (!piped.length) {
      let text = '';
      for await (const chunk of stdin) text += chunk;
      piped.push(...text.split(/\r?\n/));
    }
    return piped.shift() ?? '';
  }
  stdout.write(label);
  stdin.setRawMode(true);
  stdin.setEncoding('utf8');
  stdin.resume();
  return new Promise((resolve) => {
    let value = '';
    const onData = (chunk: string) => {
      for (const char of chunk) {
        if (char === '\u0003') process.exit(130);
        if (char === '\r' || char === '\n') {
          stdin.off('data', onData);
          stdin.setRawMode(false);
          stdin.pause();
          stdout.write('\n');
          return resolve(value);
        }
        value = char === '\u007f' || char === '\b' ? value.slice(0, -1) : value + char;
      }
    };
    stdin.on('data', onData);
  });
}

const password = await readSecret('Mật khẩu (ít nhất 12 ký tự, không hiện khi gõ): ');
if (password.length < 12 || password.length > 200) {
  console.error('Mật khẩu phải có từ 12 đến 200 ký tự.');
  process.exit(1);
}
if ((await readSecret('Nhập lại mật khẩu: ')) !== password) {
  console.error('Hai lần nhập không khớp.');
  process.exit(1);
}

const db = await getDb();
await db.batch(
  [
    {
      sql: `INSERT INTO admins (id, email, name, password_hash, created_at) VALUES (?, ?, ?, ?, ?)
            ON CONFLICT(email) DO UPDATE SET name = excluded.name, password_hash = excluded.password_hash`,
      args: [randomUUID(), email, name, await hashPassword(password), Date.now()],
    },
    // A password reset signs out every existing session.
    { sql: 'DELETE FROM sessions WHERE admin_id = (SELECT id FROM admins WHERE email = ?)', args: [email] },
  ],
  'write',
);
console.log(`Đã lưu tài khoản ${email}.`);
process.exit(0);
