import type { MetadataRoute } from 'next';
import { personKeys } from '@/content/facts';
import { href, pageKeys, personHref, type Lang } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...pageKeys.map((key) => (lang: Lang) => href(lang, key)),
    ...personKeys.map((key) => (lang: Lang) => personHref(lang, key)),
  ];
  return paths.flatMap((path) => {
    const languages = { vi: siteUrl + path('vi'), en: siteUrl + path('en') };
    return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
  });
}
