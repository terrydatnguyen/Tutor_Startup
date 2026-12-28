// Applied automatically on first use. Add new statements at the end; never edit released ones.
export const migrations: string[][] = [
  [
    `CREATE TABLE admins (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      created_at INTEGER NOT NULL
    )`,
    `CREATE TABLE sessions (
      token_hash TEXT PRIMARY KEY,
      admin_id TEXT NOT NULL REFERENCES admins(id) ON DELETE CASCADE,
      expires_at INTEGER NOT NULL
    )`,
    `CREATE TABLE leads (
      id TEXT PRIMARY KEY,
      submission_id TEXT NOT NULL UNIQUE,
      fingerprint TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      assigned_tutor TEXT NOT NULL DEFAULT '',
      registrant TEXT NOT NULL,
      name TEXT NOT NULL,
      search_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      is_minor INTEGER NOT NULL,
      guardian_name TEXT NOT NULL,
      guardian_phone TEXT NOT NULL,
      grade TEXT NOT NULL,
      curriculum TEXT NOT NULL,
      subjects TEXT NOT NULL,
      email TEXT NOT NULL,
      school TEXT NOT NULL,
      area TEXT NOT NULL,
      vinhomes TEXT NOT NULL,
      tutor TEXT NOT NULL,
      mode TEXT NOT NULL,
      schedule TEXT NOT NULL,
      goals TEXT NOT NULL,
      difficulty TEXT NOT NULL,
      note TEXT NOT NULL,
      lang TEXT NOT NULL,
      consent_at INTEGER NOT NULL
    )`,
    `CREATE INDEX leads_created ON leads(created_at)`,
    `CREATE INDEX leads_fingerprint ON leads(fingerprint, created_at)`,
    `CREATE TABLE lead_notes (
      id TEXT PRIMARY KEY,
      lead_id TEXT NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
      admin_name TEXT NOT NULL,
      body TEXT NOT NULL,
      created_at INTEGER NOT NULL
    )`,
    `CREATE INDEX lead_notes_lead ON lead_notes(lead_id, created_at)`,
    `CREATE TABLE audit_log (
      id TEXT PRIMARY KEY,
      admin_id TEXT NOT NULL,
      admin_name TEXT NOT NULL,
      lead_id TEXT NOT NULL,
      action TEXT NOT NULL,
      detail TEXT NOT NULL,
      created_at INTEGER NOT NULL
    )`,
    `CREATE INDEX audit_lead ON audit_log(lead_id, created_at)`,
    `CREATE TABLE rate_limits (
      key TEXT PRIMARY KEY,
      count INTEGER NOT NULL,
      expires_at INTEGER NOT NULL
    )`,
  ],
];
