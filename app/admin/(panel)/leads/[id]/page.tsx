import Link from 'next/link';
import { notFound } from 'next/navigation';
import { StatusSelect } from '@/components/admin-controls';
import { personKeys } from '@/content/facts';
import { requireAdmin } from '@/lib/auth';
import { formatPhone, formatTime } from '@/lib/format';
import { curriculumLabels, goalLabels, gradeLabel, modeLabels, registrantLabels, subjectLabels, tutorLabels } from '@/lib/labels';
import { getLead } from '@/lib/leads';
import { changeTutor, removeLead, saveNote } from '../../../actions';

const Phone = ({ value }: { value: string }) => (
  <><a href={`tel:${value}`}>{formatPhone(value)}</a> <a href={`https://zalo.me/${value.replace(/^\+/, '')}`} target="_blank" rel="noreferrer">Mở Zalo</a></>
);

export default async function LeadPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const result = await getLead((await params).id);
  if (!result) notFound();
  const { lead, notes, history } = result;
  const rows: [string, React.ReactNode][] = [
    ['Người đăng ký', registrantLabels[lead.registrant] + (lead.isMinor ? ' (dưới 18 tuổi)' : '')],
    ['Điện thoại / Zalo', <Phone key="phone" value={lead.phone} />],
    ['Phụ huynh / người giám hộ', lead.guardianName],
    ['Điện thoại phụ huynh', lead.guardianPhone && <Phone key="guardian" value={lead.guardianPhone} />],
    ['Email', lead.email && <a key="email" href={`mailto:${lead.email}`}>{lead.email}</a>],
    ['Khối lớp', gradeLabel(lead.grade)],
    ['Chương trình', curriculumLabels[lead.curriculum]],
    ['Môn học', lead.subjects.map((key) => subjectLabels[key]).join(', ')],
    ['Gia sư mong muốn', lead.tutor && tutorLabels[lead.tutor]],
    ['Hình thức học', lead.mode && modeLabels[lead.mode]],
    ['Khung giờ', lead.schedule],
    ['Trường', lead.school],
    ['Khu vực', lead.area],
    ['Khu đô thị Vinhomes', lead.vinhomes],
    ['Mục tiêu', lead.goals.map((key) => goalLabels[key]).join(', ')],
    ['Khó khăn hiện tại', lead.difficulty],
    ['Ghi chú của gia đình', lead.note],
    ['Ngôn ngữ website', lead.lang === 'en' ? 'Tiếng Anh' : 'Tiếng Việt'],
  ];

  return (
    <>
      <p><Link href="/admin/leads">Tất cả yêu cầu</Link></p>
      <h1>{lead.name}</h1>
      <p className="muted">Gửi lúc {formatTime(lead.createdAt)}</p>
      <div className="lead-grid">
        <section className="block">
          <h2>Thông tin đăng ký</h2>
          <dl className="details">{rows.filter(([, value]) => value).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        </section>
        <div>
          <section className="block">
            <h2>Xử lý</h2>
            <p className="label">Trạng thái</p>
            <StatusSelect id={lead.id} status={lead.status} name={lead.name} />
            <form action={changeTutor} className="inline">
              <input type="hidden" name="id" value={lead.id} />
              <label>Phân công gia sư
                <select key={lead.assignedTutor} name="tutor" defaultValue={lead.assignedTutor}>
                  <option value="">Chưa phân công</option>
                  {personKeys.map((key) => <option key={key} value={key}>{tutorLabels[key]}</option>)}
                </select>
              </label>
              <button>Lưu</button>
            </form>
          </section>
          <section className="block">
            <h2>Ghi chú nội bộ</h2>
            <form action={saveNote} key={notes.length}>
              <input type="hidden" name="id" value={lead.id} />
              <label>Ghi chú mới<textarea name="body" rows={3} maxLength={2000} required /></label>
              <button>Thêm ghi chú</button>
            </form>
            <ul className="log">{notes.map((note) => <li key={note.id}><span>{note.body}</span><small>{note.author}, {formatTime(note.at)}</small></li>)}</ul>
          </section>
          <section className="block">
            <h2>Lịch sử thay đổi</h2>
            {history.length === 0 && <p className="muted">Chưa có thay đổi nào.</p>}
            <ul className="log">{history.map((entry) => <li key={entry.id}><strong>{entry.action}</strong> {entry.detail}<small>{entry.author}, {formatTime(entry.at)}</small></li>)}</ul>
          </section>
          <details className="danger">
            <summary>Xóa yêu cầu này</summary>
            <p>Toàn bộ thông tin và ghi chú của {lead.name} sẽ bị xóa vĩnh viễn.</p>
            <form action={removeLead}><input type="hidden" name="id" value={lead.id} /><button>Xóa vĩnh viễn</button></form>
          </details>
        </div>
      </div>
    </>
  );
}
