// Server only. All reads and writes of registrations.
import { randomUUID } from 'node:crypto';
import type { InValue, Row } from '@libsql/client';
import type { Admin } from './auth';
import { getDb } from './db';
import { gradeLabel, statusLabels, tutorLabels } from './labels';
import type { Curriculum, Goal, Grade, LeadData, Mode, Registrant, Status, Subject, Tutor } from './lead';
import { sha256 } from './security';

export type Lead = Omit<LeadData, 'guardianPermission' | 'consent'> & {
  id: string;
  createdAt: number;
  status: Status;
  assignedTutor: Exclude<Tutor, 'advise'> | '';
  lang: string;
};
export type LeadFilters = {
  q?: string; status?: string; curriculum?: string; grade?: string; subject?: string; tutor?: string; from?: string; to?: string;
};

const duplicateWindowMs = 10 * 60 * 1000;

/** Lets "nguyen" match "Nguyễn". */
const searchable = (value: string) =>
  value.normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/gi, 'd').toLowerCase();

function toLead(row: Row): Lead {
  return {
    id: String(row.id),
    createdAt: Number(row.created_at),
    status: row.status as Status,
    assignedTutor: row.assigned_tutor as Lead['assignedTutor'],
    registrant: row.registrant as Registrant | '',
    name: String(row.name),
    phone: String(row.phone),
    isMinor: Boolean(row.is_minor),
    guardianName: String(row.guardian_name),
    guardianPhone: String(row.guardian_phone),
    grade: row.grade as Grade,
    curriculum: row.curriculum as Curriculum | '',
    subjects: JSON.parse(String(row.subjects)) as Subject[],
    email: String(row.email),
    school: String(row.school),
    area: String(row.area),
    vinhomes: String(row.vinhomes),
    tutor: row.tutor as Tutor | '',
    mode: row.mode as Mode | '',
    schedule: String(row.schedule),
    goals: JSON.parse(String(row.goals)) as Goal[],
    difficulty: String(row.difficulty),
    note: String(row.note),
    lang: String(row.lang),
  };
}

/** Saves once. A retry of the same form, or identical content within ten minutes, is reported as already saved. */
export async function saveLead(data: LeadData, submissionId: string, lang: 'vi' | 'en'): Promise<{ created: boolean; lead: Lead }> {
  const db = await getDb();
  const now = Date.now();
  const fingerprint = sha256(JSON.stringify(data));
  const values: Record<string, InValue> = {
    id: randomUUID(), submission_id: submissionId, fingerprint, created_at: now,
    registrant: data.registrant, name: data.name, search_name: searchable(data.name), phone: data.phone,
    is_minor: data.isMinor ? 1 : 0, guardian_name: data.guardianName, guardian_phone: data.guardianPhone,
    grade: data.grade, curriculum: data.curriculum, subjects: JSON.stringify(data.subjects), email: data.email,
    school: data.school, area: data.area, vinhomes: data.vinhomes, tutor: data.tutor, mode: data.mode,
    schedule: data.schedule, goals: JSON.stringify(data.goals), difficulty: data.difficulty, note: data.note,
    lang, consent_at: now,
  };
  const columns = Object.keys(values);
  const inserted = await db.execute({
    sql: `INSERT INTO leads (${columns.join(', ')}) SELECT ${columns.map(() => '?').join(', ')}
          WHERE NOT EXISTS (SELECT 1 FROM leads WHERE fingerprint = ? AND created_at > ?)
          ON CONFLICT(submission_id) DO NOTHING RETURNING *`,
    args: [...Object.values(values), fingerprint, now - duplicateWindowMs],
  });
  if (inserted.rows.length) return { created: true, lead: toLead(inserted.rows[0]) };
  const existing = await db.execute({
    sql: 'SELECT * FROM leads WHERE submission_id = ? OR (fingerprint = ? AND created_at > ?) LIMIT 1',
    args: [submissionId, fingerprint, now - duplicateWindowMs],
  });
  if (!existing.rows.length) throw new Error('Registration was not saved.');
  return { created: false, lead: toLead(existing.rows[0]) };
}

/** Dates in filters are calendar days in Vietnam (UTC+7). */
const dayStart = (day: string | undefined) => {
  const time = day && /^\d{4}-\d{2}-\d{2}$/.test(day) ? Date.parse(`${day}T00:00:00+07:00`) : NaN;
  return Number.isNaN(time) ? null : time;
};

export async function listLeads(filters: LeadFilters): Promise<Lead[]> {
  const where: string[] = [];
  const args: InValue[] = [];
  const add = (sql: string, value: InValue) => {
    where.push(sql);
    args.push(value);
  };
  if (filters.q?.trim()) add(`instr(search_name, ?) > 0`, searchable(filters.q.trim()));
  if (filters.status) add('status = ?', filters.status);
  if (filters.curriculum) add('curriculum = ?', filters.curriculum);
  if (filters.grade) add('grade = ?', filters.grade);
  if (filters.subject) add('EXISTS (SELECT 1 FROM json_each(leads.subjects) WHERE value = ?)', filters.subject);
  if (filters.tutor) add('tutor = ?', filters.tutor);
  const from = dayStart(filters.from);
  const to = dayStart(filters.to);
  if (from !== null) add('created_at >= ?', from);
  if (to !== null) add('created_at < ?', to + 24 * 60 * 60 * 1000);
  const { rows } = await (await getDb()).execute({
    sql: `SELECT * FROM leads ${where.length ? `WHERE ${where.join(' AND ')}` : ''} ORDER BY created_at DESC`,
    args,
  });
  return rows.map(toLead);
}

export async function getLead(id: string) {
  const db = await getDb();
  const [lead, notes, history] = await db.batch(
    [
      { sql: 'SELECT * FROM leads WHERE id = ?', args: [id] },
      { sql: 'SELECT id, admin_name, body, created_at FROM lead_notes WHERE lead_id = ? ORDER BY created_at DESC', args: [id] },
      { sql: 'SELECT id, admin_name, action, detail, created_at FROM audit_log WHERE lead_id = ? ORDER BY created_at DESC', args: [id] },
    ],
    'read',
  );
  if (!lead.rows.length) return null;
  return {
    lead: toLead(lead.rows[0]),
    notes: notes.rows.map((r) => ({ id: String(r.id), author: String(r.admin_name), body: String(r.body), at: Number(r.created_at) })),
    history: history.rows.map(toAudit),
  };
}

const toAudit = (r: Row) => ({
  id: String(r.id), author: String(r.admin_name), action: String(r.action), detail: String(r.detail), at: Number(r.created_at),
});

export async function getStats() {
  const db = await getDb();
  const count = (column: string) => `SELECT ${column} AS key, COUNT(*) AS total FROM leads GROUP BY ${column}`;
  const [byStatus, byCurriculum, byGrade, bySubject, recent] = await db.batch(
    [
      count('status'), count('curriculum'), count('grade'),
      'SELECT value AS key, COUNT(*) AS total FROM leads, json_each(leads.subjects) GROUP BY value',
      'SELECT id, admin_name, action, detail, created_at FROM audit_log ORDER BY created_at DESC LIMIT 12',
    ],
    'read',
  );
  const map = (rows: Row[]) => Object.fromEntries(rows.map((r) => [String(r.key), Number(r.total)])) as Record<string, number>;
  return {
    byStatus: map(byStatus.rows), byCurriculum: map(byCurriculum.rows), byGrade: map(byGrade.rows),
    bySubject: map(bySubject.rows), recent: recent.rows.map(toAudit),
  };
}

const auditStatement = (admin: Admin, leadId: string, action: string, detail: string) => ({
  sql: `INSERT INTO audit_log (id, admin_id, admin_name, lead_id, action, detail, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)`,
  args: [randomUUID(), admin.id, admin.name, leadId, action, detail, Date.now()] as InValue[],
});

export async function audit(admin: Admin, action: string, detail: string): Promise<void> {
  await (await getDb()).execute(auditStatement(admin, '', action, detail));
}

export async function setStatus(admin: Admin, id: string, status: Status): Promise<void> {
  const current = (await getLead(id))?.lead;
  if (!current || current.status === status) return;
  await (await getDb()).batch(
    [
      { sql: 'UPDATE leads SET status = ? WHERE id = ?', args: [status, id] },
      auditStatement(admin, id, 'Đổi trạng thái', `${statusLabels[current.status]} → ${statusLabels[status]}`),
    ],
    'write',
  );
}

export async function assignTutor(admin: Admin, id: string, tutor: Lead['assignedTutor']): Promise<void> {
  const current = (await getLead(id))?.lead;
  if (!current || current.assignedTutor === tutor) return;
  const label = (value: Lead['assignedTutor']) => (value ? tutorLabels[value] : 'Chưa phân công');
  await (await getDb()).batch(
    [
      { sql: 'UPDATE leads SET assigned_tutor = ? WHERE id = ?', args: [tutor, id] },
      auditStatement(admin, id, 'Phân công gia sư', `${label(current.assignedTutor)} → ${label(tutor)}`),
    ],
    'write',
  );
}

export async function addNote(admin: Admin, id: string, body: string): Promise<void> {
  if (!(await getLead(id))) return;
  await (await getDb()).batch(
    [
      { sql: 'INSERT INTO lead_notes (id, lead_id, admin_name, body, created_at) VALUES (?, ?, ?, ?, ?)', args: [randomUUID(), id, admin.name, body, Date.now()] },
      auditStatement(admin, id, 'Thêm ghi chú', ''),
    ],
    'write',
  );
}

/** Removes the person's data entirely. The audit entry keeps only the grade, not who it was. */
export async function deleteLead(admin: Admin, id: string): Promise<void> {
  const current = (await getLead(id))?.lead;
  if (!current) return;
  await (await getDb()).batch(
    [
      { sql: 'DELETE FROM lead_notes WHERE lead_id = ?', args: [id] },
      { sql: 'DELETE FROM leads WHERE id = ?', args: [id] },
      auditStatement(admin, id, 'Xóa đăng ký', gradeLabel(current.grade)),
    ],
    'write',
  );
}
