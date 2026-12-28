// Server only. Optional alerts, sent after the registration is already saved. A failure here never affects the visitor.
import { curriculumLabels, gradeLabel, subjectLabels, tutorLabels } from './labels';
import type { Lead } from './leads';
import { siteUrl } from './site';

export const notificationStatus = () => ({
  email: Boolean(process.env.RESEND_API_KEY && process.env.NOTIFY_EMAIL_FROM && process.env.NOTIFY_EMAIL_TO),
  sheets: Boolean(process.env.SHEETS_WEBHOOK_URL && process.env.SHEETS_WEBHOOK_SECRET),
});

async function post(url: string, body: unknown, headers: Record<string, string> = {}): Promise<void> {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
}

export async function notifyNewLead(lead: Lead): Promise<void> {
  const enabled = notificationStatus();
  const subjects = lead.subjects.map((subject) => subjectLabels[subject]).join(', ');
  const jobs: [string, Promise<void>][] = [];
  if (enabled.email) {
    // No names or phone numbers in email: the details stay behind the admin login.
    jobs.push(['email', post('https://api.resend.com/emails', {
      from: process.env.NOTIFY_EMAIL_FROM,
      to: process.env.NOTIFY_EMAIL_TO!.split(',').map((address) => address.trim()),
      subject: 'D&N Academy: có yêu cầu tư vấn mới',
      text: `${gradeLabel(lead.grade)} – ${curriculumLabels[lead.curriculum]} – ${subjects}\n\nXem chi tiết: ${siteUrl}/admin/leads/${lead.id}`,
    }, { authorization: `Bearer ${process.env.RESEND_API_KEY}` })]);
  }
  if (enabled.sheets) {
    jobs.push(['sheets', post(process.env.SHEETS_WEBHOOK_URL!, {
      secret: process.env.SHEETS_WEBHOOK_SECRET,
      createdAt: new Date(lead.createdAt).toISOString(),
      name: lead.name,
      phone: lead.phone,
      grade: gradeLabel(lead.grade),
      curriculum: curriculumLabels[lead.curriculum],
      subjects,
      tutor: lead.tutor ? tutorLabels[lead.tutor] : '',
      link: `${siteUrl}/admin/leads/${lead.id}`,
    })]);
  }
  const results = await Promise.allSettled(jobs.map(([, job]) => job));
  results.forEach((result, index) => {
    if (result.status === 'rejected') console.error(`Notification "${jobs[index][0]}" failed for lead ${lead.id}:`, String(result.reason));
  });
}
