import { isPerson, type PersonKey } from '@/content/facts';

export type Lang = 'vi' | 'en';

export const routes = {
  home: { vi: '', en: '' },
  records: { vi: 'ho-so', en: 'records' },
  // Hidden for now. To bring the page back, search for "story:" and "Story" and uncomment those lines.
  // story: { vi: 'cau-chuyen', en: 'story' },
  faq: { vi: 'hoi-dap', en: 'faq' },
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

/** One person's own page, under the records page. */
export const personHref = (lang: Lang, person: PersonKey) => `${href(lang, 'records')}/${person}`;
export function findPerson(lang: Lang, slug: string[] | undefined): PersonKey | null {
  const [page, person, ...rest] = slug ?? [];
  return page === routes.records[lang] && isPerson(person) && rest.length === 0 ? person : null;
}
