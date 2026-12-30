'use server';

import { refresh } from 'next/cache';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { isPerson } from '@/content/facts';
import { requireAdmin, signIn, signOut } from '@/lib/auth';
import { statuses, type Status } from '@/lib/lead';
import { addNote, assignTutor, deleteLead, setStatus } from '@/lib/leads';
import { allow, clientIp } from '@/lib/security';

const text = (form: FormData, field: string) => {
  const value = form.get(field);
  return typeof value === 'string' ? value.trim() : '';
};

export async function login(_previous: string, form: FormData): Promise<string> {
  const email = text(form, 'email').toLowerCase().slice(0, 254);
  const password = form.get('password');
  if (!email || typeof password !== 'string' || !password || password.length > 200) return 'Vui lòng nhập email và mật khẩu.';
  const window = 15 * 60 * 1000;
  const allowed = (await allow('login-email', email, 10, window)) && (await allow('login-ip', clientIp(await headers()), 50, window));
  if (!allowed) return 'Đăng nhập sai quá nhiều lần. Vui lòng thử lại sau 15 phút.';
  if (!(await signIn(email, password))) return 'Email hoặc mật khẩu không đúng.';
  redirect('/admin');
}

export async function logout() {
  await signOut();
  redirect('/admin/login');
}

export async function changeStatus(form: FormData) {
  const admin = await requireAdmin();
  const status = text(form, 'status') as Status;
  if (statuses.includes(status)) await setStatus(admin, text(form, 'id'), status);
  refresh();
}

export async function changeTutor(form: FormData) {
  const admin = await requireAdmin();
  const tutor = text(form, 'tutor');
  if (tutor === '' || isPerson(tutor)) await assignTutor(admin, text(form, 'id'), tutor);
  refresh();
}

export async function saveNote(form: FormData) {
  const admin = await requireAdmin();
  const body = text(form, 'body').slice(0, 2000);
  if (body) await addNote(admin, text(form, 'id'), body);
  refresh();
}

export async function removeLead(form: FormData) {
  const admin = await requireAdmin();
  await deleteLead(admin, text(form, 'id'));
  redirect('/admin/leads');
}
