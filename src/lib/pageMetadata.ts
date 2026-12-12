import { SITE } from '@/config/site';
import type { Metadata } from 'next';

type PageMetadataInput = Readonly<{
  title: string;
  description: string;
  /** Route path starting with a slash, e.g. "/story" */
  path: string;
}>;

/**
 * Metadata for an inner page. Sets the page's own canonical URL so it
 * does not inherit the home page's from the root layout.
 */
export function pageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  const fullTitle = `${title} — ${SITE.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: SITE.name,
      url: path,
      title: fullTitle,
      description,
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description },
  };
}
