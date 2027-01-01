import assert from 'node:assert/strict';
import { test } from 'node:test';
import { csvCell } from '../lib/csv.ts';
import { emptyLead, normalizePhone, validateLead } from '../lib/lead.ts';

const valid = {
  ...emptyLead, registrant: 'parent', name: ' Trần Thị B ', phone: '+84 901 234 567', grade: '9', curriculum: 'igcse', subjects: ['math'], consent: true,
};

test('phone numbers are normalized or rejected', () => {
  assert.equal(normalizePhone('0901.234.567'), '0901234567');
  assert.equal(normalizePhone('84901234567'), '0901234567');
  assert.equal(normalizePhone('+65 8123 4567'), '+6581234567');
  for (const bad of ['', '12345', '090123456', '09012345678', 'abc0901234567']) assert.equal(normalizePhone(bad), null, bad);
});

test('a complete request is accepted and cleaned', () => {
  const { data, errors } = validateLead(valid);
  assert.equal(errors, null);
  assert.equal(data?.name, 'Trần Thị B');
  assert.equal(data?.phone, '0901234567');
  assert.equal(data?.isMinor, false);
});

test('required fields and consent are enforced', () => {
  assert.deepEqual(Object.keys(validateLead({}).errors ?? {}).sort(), ['consent', 'grade', 'name', 'phone', 'subjects']);
  assert.deepEqual(validateLead(null).errors, validateLead({}).errors);
});

test('the short form needs only a name, a phone number, the grade and the subjects', () => {
  const { data, errors } = validateLead({ name: 'B', phone: '0901234567', grade: '9', subjects: ['math', 'physics'], consent: true });
  assert.equal(errors, null);
  assert.deepEqual([data?.registrant, data?.curriculum, data?.subjects], ['', '', ['math', 'physics']]);
});

test('students under 18 need a guardian contact and permission; adults do not', () => {
  const student = { ...valid, registrant: 'student' };
  assert.deepEqual(validateLead(student).errors, { guardianName: 'required', guardianPhone: 'required', guardianPermission: 'required' });
  assert.equal(validateLead({ ...student, guardianName: 'Mẹ', guardianPhone: '0912345678', guardianPermission: true }).errors, null);
  assert.equal(validateLead({ ...student, isMinor: false }).errors, null);
});

test('unknown choices, wrong types and long text are rejected', () => {
  const { errors } = validateLead({ ...valid, grade: '13', subjects: ['magic'], email: 'x@', note: 'a'.repeat(1001), school: 5, tutor: 'someone' });
  assert.deepEqual(errors, { grade: 'invalid', subjects: 'invalid', email: 'email', note: 'long', school: 'invalid', tutor: 'invalid' });
});

test('CSV cells cannot start a spreadsheet formula', () => {
  assert.equal(csvCell('=HYPERLINK("x")'), `"'=HYPERLINK(""x"")"`);
  assert.equal(csvCell(' +1'), `"' +1"`);
  assert.equal(csvCell('Lớp 9'), '"Lớp 9"');
});
