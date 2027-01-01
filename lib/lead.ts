// Shared by the browser form, the API and the admin area. Keep free of imports so tests can load it directly.

export const registrants = ['parent', 'student'] as const;
export const grades = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', 'other'] as const;
export const curricula = [
  'moet', 'bilingual', 'cambridge-primary', 'cambridge-lower-secondary', 'igcse', 'a-level', 'other',
] as const;
export const subjects = [
  'math', 'physics', 'chemistry', 'biology', 'english', 'computer-science', 'programming', 'business', 'logic', 'science', 'other',
] as const;
export const tutors = ['dat', 'nguyen', 'ngan', 'advise'] as const;
export const modes = ['offline', 'online', 'flexible'] as const;
export const goals = [
  'foundation', 'grades', 'catch-up', 'advance', 'tests', 'cambridge-exam', 'study-skills', 'logic', 'other',
] as const;
export const statuses = ['new', 'contacted', 'consultation', 'trial', 'enrolled', 'follow-up', 'closed'] as const;

export type Registrant = (typeof registrants)[number];
export type Grade = (typeof grades)[number];
export type Curriculum = (typeof curricula)[number];
export type Subject = (typeof subjects)[number];
export type Tutor = (typeof tutors)[number];
export type Mode = (typeof modes)[number];
export type Goal = (typeof goals)[number];
export type Status = (typeof statuses)[number];

export type LeadInput = {
  registrant: Registrant | '';
  name: string;
  phone: string;
  isMinor: boolean;
  guardianName: string;
  guardianPhone: string;
  guardianPermission: boolean;
  grade: Grade | '';
  curriculum: Curriculum | '';
  subjects: Subject[];
  email: string;
  school: string;
  area: string;
  vinhomes: string;
  tutor: Tutor | '';
  mode: Mode | '';
  schedule: string;
  goals: Goal[];
  difficulty: string;
  note: string;
  consent: boolean;
};

/** The form asks only for a name, a phone number, the grade and the subjects; the rest may be empty. */
export type LeadData = LeadInput & { grade: Grade };
export type LeadField = keyof LeadInput;
export type LeadErrorCode = 'required' | 'phone' | 'email' | 'long' | 'invalid';
export type LeadErrors = Partial<Record<LeadField, LeadErrorCode>>;

export const emptyLead: LeadInput = {
  registrant: '', name: '', phone: '', isMinor: true, guardianName: '', guardianPhone: '', guardianPermission: false,
  grade: '', curriculum: '', subjects: [], email: '', school: '', area: '', vinhomes: '', tutor: '', mode: '',
  schedule: '', goals: [], difficulty: '', note: '', consent: false,
};

/** Vietnamese numbers become 0xxxxxxxxx; other countries keep the +code form. Returns null if not a phone number. */
export function normalizePhone(value: string): string | null {
  let phone = value.replace(/[\s.\-()]/g, '');
  if (phone.startsWith('00')) phone = `+${phone.slice(2)}`;
  if (/^\+?84\d{9}$/.test(phone)) phone = `0${phone.replace(/^\+?84/, '')}`;
  return /^0\d{9}$/.test(phone) || /^\+[1-9]\d{7,14}$/.test(phone) ? phone : null;
}

const maxLength = {
  name: 100, phone: 30, guardianName: 100, guardianPhone: 30, email: 254, school: 150, area: 150, vinhomes: 100,
  schedule: 200, difficulty: 1000, note: 1000,
} as const;

export function validateLead(raw: unknown): { data: LeadData; errors: null } | { data: null; errors: LeadErrors } {
  const source = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const errors: LeadErrors = {};

  const text = (field: keyof typeof maxLength, required = false) => {
    const input = source[field];
    if (input !== undefined && typeof input !== 'string') errors[field] = 'invalid';
    const value = typeof input === 'string' ? input.trim() : '';
    if (value.length > maxLength[field]) errors[field] = 'long';
    else if (required && !value) errors[field] = 'required';
    return value;
  };
  const choice = <T extends string>(field: LeadField, options: readonly T[], required = false): T | '' => {
    const value = source[field];
    if (value === undefined || value === '') {
      if (required) errors[field] = 'required';
      return '';
    }
    if (options.includes(value as T)) return value as T;
    errors[field] = 'invalid';
    return '';
  };
  const list = <T extends string>(field: LeadField, options: readonly T[], required = false): T[] => {
    const value = source[field] ?? [];
    if (!Array.isArray(value) || !value.every((item) => options.includes(item))) {
      errors[field] = 'invalid';
      return [];
    }
    if (required && value.length === 0) errors[field] = 'required';
    return options.filter((option) => value.includes(option));
  };
  const phone = (field: 'phone' | 'guardianPhone') => {
    const value = text(field, true);
    if (errors[field]) return value;
    const normalized = normalizePhone(value);
    if (!normalized) errors[field] = 'phone';
    return normalized ?? value;
  };

  const registrant = choice('registrant', registrants);
  const minorStudent = registrant === 'student' && source.isMinor !== false;
  const data = {
    registrant,
    name: text('name', true),
    phone: phone('phone'),
    isMinor: minorStudent,
    guardianName: minorStudent ? text('guardianName', true) : '',
    guardianPhone: minorStudent ? phone('guardianPhone') : '',
    guardianPermission: minorStudent && source.guardianPermission === true,
    grade: choice('grade', grades, true),
    curriculum: choice('curriculum', curricula),
    subjects: list('subjects', subjects, true),
    email: text('email'),
    school: text('school'),
    area: text('area'),
    vinhomes: text('vinhomes'),
    tutor: choice('tutor', tutors),
    mode: choice('mode', modes),
    schedule: text('schedule'),
    goals: list('goals', goals),
    difficulty: text('difficulty'),
    note: text('note'),
    consent: source.consent === true,
  };
  if (minorStudent && !data.guardianPermission) errors.guardianPermission = 'required';
  if (!data.consent) errors.consent = 'required';
  if (data.email && !errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'email';

  return Object.keys(errors).length ? { data: null, errors } : { data: data as LeadData, errors: null };
}
