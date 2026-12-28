import type { NextRequest } from 'next/server';
import { getAdmin } from '@/lib/auth';
import { toCsv } from '@/lib/csv';
import { formatPhone, formatTime } from '@/lib/format';
import { curriculumLabels, goalLabels, gradeLabel, modeLabels, registrantLabels, statusLabels, subjectLabels, tutorLabels } from '@/lib/labels';
import { audit, listLeads } from '@/lib/leads';

export async function GET(request: NextRequest) {
  const admin = await getAdmin();
  if (!admin) return new Response('Unauthorized', { status: 401 });
  const leads = await listLeads(Object.fromEntries(request.nextUrl.searchParams));
  await audit(admin, 'Xuất CSV', `${leads.length} yêu cầu`);
  const csv = toCsv([
    ['Ngày gửi', 'Trạng thái', 'Phân công', 'Người đăng ký', 'Họ tên', 'Điện thoại', 'Phụ huynh', 'Điện thoại phụ huynh', 'Email', 'Lớp', 'Chương trình', 'Môn học',
      'Gia sư mong muốn', 'Hình thức', 'Khung giờ', 'Trường', 'Khu vực', 'Vinhomes', 'Mục tiêu', 'Khó khăn', 'Ghi chú'],
    ...leads.map((lead) => [
      formatTime(lead.createdAt), statusLabels[lead.status], lead.assignedTutor && tutorLabels[lead.assignedTutor], registrantLabels[lead.registrant], lead.name,
      formatPhone(lead.phone), lead.guardianName, formatPhone(lead.guardianPhone), lead.email, gradeLabel(lead.grade), curriculumLabels[lead.curriculum],
      lead.subjects.map((key) => subjectLabels[key]).join('; '), lead.tutor && tutorLabels[lead.tutor], lead.mode && modeLabels[lead.mode], lead.schedule,
      lead.school, lead.area, lead.vinhomes, lead.goals.map((key) => goalLabels[key]).join('; '), lead.difficulty, lead.note,
    ]),
  ]);
  return new Response(csv, {
    headers: {
      'content-type': 'text/csv; charset=utf-8',
      'content-disposition': `attachment; filename="dn-academy-${new Date().toISOString().slice(0, 10)}.csv"`,
      'cache-control': 'no-store',
    },
  });
}
