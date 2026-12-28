import Link from 'next/link';
import { StatusSelect } from '@/components/admin-controls';
import { requireAdmin } from '@/lib/auth';
import { formatPhone, formatTime } from '@/lib/format';
import { curriculumLabels, gradeLabel, statusLabels, subjectLabels, tutorLabels } from '@/lib/labels';
import { curricula, grades, statuses, subjects, tutors } from '@/lib/lead';
import { listLeads, type Lead, type LeadFilters } from '@/lib/leads';

const filterNames = ['q', 'status', 'curriculum', 'grade', 'subject', 'tutor', 'from', 'to'] as const;

function Filter<T extends string>({ name, label, value, options, format }: { name: string; label: string; value?: string; options: readonly T[]; format: (option: T) => string }) {
  return (
    <label>{label}
      <select name={name} defaultValue={value ?? ''}>
        <option value="">Tất cả</option>
        {options.map((option) => <option key={option} value={option}>{format(option)}</option>)}
      </select>
    </label>
  );
}

const subjectText = (lead: Lead) => lead.subjects.map((subject) => subjectLabels[subject]).join(', ');
const wanted = (lead: Lead) => (lead.tutor ? tutorLabels[lead.tutor] : 'Không chọn');
const assigned = (lead: Lead) => (lead.assignedTutor ? tutorLabels[lead.assignedTutor] : 'Chưa phân công');

export default async function LeadsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireAdmin();
  const params = await searchParams;
  const filters: LeadFilters = {};
  for (const name of filterNames) if (typeof params[name] === 'string' && params[name]) filters[name] = params[name];
  const board = params.view === 'board';
  const leads = await listLeads(filters);
  const query = (extra: Record<string, string> = {}) => new URLSearchParams({ ...(filters as Record<string, string>), ...extra }).toString();

  return (
    <>
      <div className="heading">
        <h1>Yêu cầu tư vấn</h1>
        <nav aria-label="Kiểu xem">
          <Link href={`/admin/leads?${query()}`} aria-current={board ? undefined : 'page'}>Bảng</Link>
          <Link href={`/admin/leads?${query({ view: 'board' })}`} aria-current={board ? 'page' : undefined}>Kanban</Link>
        </nav>
        <a className="button" href={`/admin/export?${query()}`}>Xuất CSV</a>
      </div>

      <form className="filters" key={query()}>
        {board && <input type="hidden" name="view" value="board" />}
        <label>Tên người liên hệ<input name="q" type="search" defaultValue={filters.q} /></label>
        <Filter name="status" label="Trạng thái" value={filters.status} options={statuses} format={(key) => statusLabels[key]} />
        <Filter name="curriculum" label="Chương trình" value={filters.curriculum} options={curricula} format={(key) => curriculumLabels[key]} />
        <Filter name="grade" label="Khối lớp" value={filters.grade} options={grades} format={gradeLabel} />
        <Filter name="subject" label="Môn học" value={filters.subject} options={subjects} format={(key) => subjectLabels[key]} />
        <Filter name="tutor" label="Gia sư mong muốn" value={filters.tutor} options={tutors} format={(key) => tutorLabels[key]} />
        <label>Từ ngày<input name="from" type="date" defaultValue={filters.from} /></label>
        <label>Đến ngày<input name="to" type="date" defaultValue={filters.to} /></label>
        <div className="filter-actions"><button>Lọc</button><Link href={board ? '/admin/leads?view=board' : '/admin/leads'}>Xóa bộ lọc</Link></div>
      </form>

      <p className="muted">{leads.length} yêu cầu</p>
      {board ? (
        <div className="board">
          {statuses.map((status) => {
            const cards = leads.filter((lead) => lead.status === status);
            return (
              <section key={status} data-status={status}>
                <h2>{statusLabels[status]} <span>{cards.length}</span></h2>
                {cards.map((lead) => (
                  <article key={lead.id}>
                    <Link href={`/admin/leads/${lead.id}`}>{lead.name}</Link>
                    <p>{gradeLabel(lead.grade)}, {curriculumLabels[lead.curriculum]}</p>
                    <p>{subjectText(lead)}</p>
                    <p className="muted">{assigned(lead)}</p>
                    <StatusSelect id={lead.id} status={lead.status} name={lead.name} />
                  </article>
                ))}
              </section>
            );
          })}
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Ngày gửi</th><th>Người liên hệ</th><th>Lớp và chương trình</th><th>Môn học</th><th>Gia sư mong muốn</th><th>Phân công</th><th>Trạng thái</th></tr></thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id}>
                  <td>{formatTime(lead.createdAt)}</td>
                  <td><Link href={`/admin/leads/${lead.id}`}>{lead.name}</Link><small>{formatPhone(lead.phone)}</small>{lead.email && <small>{lead.email}</small>}</td>
                  <td>{gradeLabel(lead.grade)}<small>{curriculumLabels[lead.curriculum]}</small></td>
                  <td>{subjectText(lead)}</td>
                  <td>{wanted(lead)}</td>
                  <td>{assigned(lead)}</td>
                  <td><StatusSelect id={lead.id} status={lead.status} name={lead.name} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          {leads.length === 0 && <p className="empty">Không có yêu cầu nào khớp với bộ lọc.</p>}
        </div>
      )}
    </>
  );
}
