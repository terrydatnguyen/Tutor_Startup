export type Lang = 'vi' | 'en';

export const routes = {
  home: { vi: '', en: '' },
  about: { vi: 've-dn', en: 'about' },
  tutors: { vi: 'doi-ngu-gia-su', en: 'tutors' },
  dat: { vi: 'doi-ngu-gia-su/nguyen-tan-dat', en: 'tutors/nguyen-tan-dat' },
  nguyen: { vi: 'doi-ngu-gia-su/huynh-lam-nguyen', en: 'tutors/huynh-lam-nguyen' },
  programs: { vi: 'chuong-trinh-hoc', en: 'programs' },
  method: { vi: 'phuong-phap-giang-day', en: 'teaching-method' },
  results: { vi: 'ket-qua-hoc-tap', en: 'results' },
  faq: { vi: 'cau-hoi-thuong-gap', en: 'faq' },
  contact: { vi: 'lien-he', en: 'contact' },
  privacy: { vi: 'chinh-sach-bao-mat', en: 'privacy' },
  terms: { vi: 'dieu-khoan-su-dung', en: 'terms' },
} as const;

export type PageKey = keyof typeof routes;
export const pageKeys = Object.keys(routes) as PageKey[];

export function href(lang: Lang, key: PageKey): string {
  const slug = routes[key][lang];
  if (lang === 'vi') return `/${slug}`;
  return slug ? `/en/${slug}` : '/en';
}

export function findPage(lang: Lang, slug: string[] | undefined): PageKey | null {
  const path = (slug ?? []).join('/');
  return pageKeys.find((key) => routes[key][lang] === path) ?? null;
}
