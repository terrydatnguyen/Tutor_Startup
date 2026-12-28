import { after } from 'next/server';
import { validateLead } from '@/lib/lead';
import { saveLead } from '@/lib/leads';
import { notifyNewLead } from '@/lib/notify';
import { allow, clientIp } from '@/lib/security';

const maxBodyBytes = 20_000;
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const fail = (status: number, error: string, extra = {}) => Response.json({ ok: false, error, ...extra }, { status });

function sameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  try {
    return origin !== null && new URL(origin).host === request.headers.get('host');
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return fail(403, 'forbidden');
  if (!request.headers.get('content-type')?.startsWith('application/json')) return fail(415, 'invalid');

  try {
    const text = await request.text();
    if (text.length > maxBodyBytes) return fail(413, 'invalid');
    let body: Record<string, unknown>;
    try {
      body = JSON.parse(text);
    } catch {
      return fail(400, 'invalid');
    }
    if (!body || typeof body !== 'object') return fail(400, 'invalid');

    // Spam checks: a hidden field people never see, and a form completed faster than a person can.
    if (body.website || typeof body.elapsedMs !== 'number' || body.elapsedMs < 3000) return fail(400, 'spam');
    if (typeof body.submissionId !== 'string' || !uuid.test(body.submissionId)) return fail(400, 'invalid');

    const { data, errors } = validateLead(body.lead);
    if (errors) return fail(422, 'validation', { fields: errors });

    const ip = clientIp(request.headers);
    // When the address is unknown every visitor shares one bucket, so its limit has to be looser.
    const perAddress = ip === 'direct' || ip === 'unknown' ? 60 : 8;
    if (!(await allow('lead-ip', ip, perAddress, 60 * 60 * 1000)) || !(await allow('lead-phone', data.phone, 6, 60 * 60 * 1000))) {
      return fail(429, 'rate');
    }

    const { created, lead } = await saveLead(data, body.submissionId, body.lang === 'en' ? 'en' : 'vi');
    if (created) after(() => notifyNewLead(lead));
    return Response.json({ ok: true }, { status: created ? 201 : 200 });
  } catch (error) {
    console.error('Saving a consultation request failed:', error);
    return fail(500, 'server');
  }
}
