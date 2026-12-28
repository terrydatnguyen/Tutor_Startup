import Link from 'next/link';
import { formatTime } from '@/lib/format';
import { requireAdmin } from '@/lib/auth';
import { curriculumLabels, gradeLabel, subjectLabels } from '@/lib/labels';
import { curricula, grades, subjects } from '@/lib/lead';
import { getStats } from '@/lib/leads';
import { notificationStatus } from '@/lib/notify';

function Bars({ title, field, rows }: { title: string; field: string; rows: { key: string; label: string; total: number }[] }) {
  const max = Math.max(1, ...rows.map((row) => row.total));
  return (
    <section className="block">
      <h2>{title}</h2>
      {rows.length === 0 && <p className="muted">Chưa có dữ liệu.</p>}
      <ul className="bars">
        {rows.map((row) => (
          <li key={row.key}>
            <Link href={`/admin/leads?${field}=${row.key}`}>{row.label}</Link>
            <i style={{ width: `${(row.total / max) * 100}%` }} aria-hidden="true" />
            <strong>{row.total}</strong>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function OverviewPage() {
  await requireAdmin();
  const stats = await getStats();
  const total = Object.values(stats.byStatus).reduce((sum, count) => sum + count, 0);
  const tiles = [
    { label: 'Tổng yêu cầu', total, query: '' },
    { label: 'Mới', total: stats.byStatus.new ?? 0, query: '?status=new' },
    { label: 'Cần theo dõi', total: stats.byStatus['follow-up'] ?? 0, query: '?status=follow-up' },
    { label: 'Đã hẹn tư vấn', total: stats.byStatus.consultation ?? 0, query: '?status=consultation' },
    { label: 'Đã nhập học', total: stats.byStatus.enrolled ?? 0, query: '?status=enrolled' },
  ];
  const rows = <T extends string>(keys: readonly T[], counts: Record<string, number>, label: (key: T) => string) =>
    keys.filter((key) => counts[key]).map((key) => ({ key, label: label(key), total: counts[key] }));
  const notify = notificationStatus();

  return (
    <>
      <h1>Tổng quan</h1>
      <ul className="tiles">
        {tiles.map((tile) => <li key={tile.label}><Link href={`/admin/leads${tile.query}`}><strong>{tile.total}</strong>{tile.label}</Link></li>)}
      </ul>
      <div className="columns">
        <Bars title="Theo chương trình" field="curriculum" rows={rows(curricula, stats.byCurriculum, (key) => curriculumLabels[key])} />
        <Bars title="Theo môn học" field="subject" rows={rows(subjects, stats.bySubject, (key) => subjectLabels[key])} />
        <Bars title="Theo khối lớp" field="grade" rows={rows(grades, stats.byGrade, gradeLabel)} />
      </div>
      <div className="columns">
        <section className="block">
          <h2>Thay đổi gần đây</h2>
          {stats.recent.length === 0 && <p className="muted">Chưa có thay đổi nào.</p>}
          <ul className="log">{stats.recent.map((entry) => <li key={entry.id}><strong>{entry.action}</strong> {entry.detail}<small>{entry.author}, {formatTime(entry.at)}</small></li>)}</ul>
        </section>
        <section className="block">
          <h2>Thông báo khi có yêu cầu mới</h2>
          <dl className="details">
            <div><dt>Email (Resend)</dt><dd>{notify.email ? 'Đã khai báo cấu hình' : 'Chưa cấu hình'}</dd></div>
            <div><dt>Google Sheets</dt><dd>{notify.sheets ? 'Đã khai báo cấu hình' : 'Chưa cấu hình'}</dd></div>
          </dl>
          <p className="muted">Mọi yêu cầu luôn được lưu tại đây, kể cả khi thông báo chưa bật. Xem README để cấu hình.</p>
        </section>
      </div>
    </>
  );
}
