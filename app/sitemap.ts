import type { MetadataRoute } from 'next';
import { href, pageKeys } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return pageKeys.flatMap((key) => {
    const languages = { vi: siteUrl + href('vi', key), en: siteUrl + href('en', key) };
    return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
  });
}
