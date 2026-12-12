import type { MetadataRoute } from 'next';
import { NAV } from '@/config/nav';
import { SITE } from '@/config/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: SITE.url, lastModified, changeFrequency: 'monthly', priority: 1 },
    ...NAV.map((item) => ({
      url: `${SITE.url}${item.href}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { url: `${SITE.url}/colophon`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
