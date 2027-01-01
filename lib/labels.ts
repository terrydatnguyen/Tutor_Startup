// Vietnamese labels for the admin area, CSV export and notifications.
import type { Curriculum, Goal, Grade, Mode, Registrant, Status, Subject, Tutor } from './lead';

export const statusLabels: Record<Status, string> = {
  new: 'Mới',
  contacted: 'Đã liên hệ',
  consultation: 'Đã hẹn tư vấn',
  trial: 'Đã hẹn học thử',
  enrolled: 'Đã nhập học',
  'follow-up': 'Cần theo dõi',
  closed: 'Đã đóng',
};
export const registrantLabels: Record<Registrant | '', string> = { '': 'Chưa rõ', parent: 'Phụ huynh', student: 'Học sinh' };
export const gradeLabel = (grade: Grade) => (grade === 'other' ? 'Khác' : `Lớp ${grade}`);
export const curriculumLabels: Record<Curriculum | '', string> = {
  '': 'Chưa rõ chương trình',
  moet: 'Bộ GD&ĐT',
  bilingual: 'Song ngữ',
  'cambridge-primary': 'Cambridge Primary',
  'cambridge-lower-secondary': 'Cambridge Lower Secondary',
  igcse: 'Cambridge IGCSE',
  'a-level': 'Cambridge AS & A-Level',
  other: 'Chương trình khác',
};
/** The only places where lessons are held. The form saves these names. */
export const areaLabels = ['Vinhomes Central Park', 'Vinhomes Golden River', 'Quận 1', 'Quận 2', 'Quận 4', 'Bình Thạnh'];
export const subjectLabels: Record<Subject, string> = {
  math: 'Toán học',
  physics: 'Vật lý',
  chemistry: 'Hóa học',
  biology: 'Sinh học',
  english: 'Tiếng Anh',
  'computer-science': 'Tin học',
  programming: 'Lập trình',
  business: 'Business Studies',
  logic: 'Tư duy logic',
  science: 'Khoa học',
  other: 'Môn khác',
};
export const tutorLabels: Record<Tutor, string> = {
  dat: 'Nguyễn Tấn Đạt',
  nguyen: 'Huỳnh Lâm Nguyên',
  ngan: 'Nguyễn Gia Ngân',
  advise: 'Cần tư vấn',
};
export const modeLabels: Record<Mode, string> = { offline: 'Trực tiếp', online: 'Online', flexible: 'Linh hoạt' };
export const goalLabels: Record<Goal, string> = {
  foundation: 'Củng cố kiến thức nền',
  grades: 'Cải thiện điểm số',
  'catch-up': 'Hỗ trợ học sinh mất gốc',
  advance: 'Nâng cao kiến thức',
  tests: 'Chuẩn bị kiểm tra',
  'cambridge-exam': 'Chuẩn bị kỳ thi Cambridge',
  'study-skills': 'Phát triển kỹ năng học tập',
  logic: 'Phát triển tư duy logic',
  other: 'Mục tiêu khác',
};
