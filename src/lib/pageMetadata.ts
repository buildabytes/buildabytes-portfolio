import { SITE } from '@/config/site';
import type { Metadata } from 'next';

type PageMetadataInput = Readonly<{
  title: string;
  description: string;
  /** Route path starting with a slash, e.g. "/story" */
  path: string;
}>;

/**
 * The site-wide share image, served from src/app/opengraph-image.png.
 * A page that sets its own openGraph block replaces the root layout's,
 * and loses the image that file adds there, so inner pages name it again.
 */
const SHARE_IMAGE = {
  url: '/opengraph-image.png',
  width: 1200,
  height: 630,
  alt: `${SITE.name}, software engineer in ${SITE.locality}.`,
} as const;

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
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [SHARE_IMAGE],
    },
  };
}
