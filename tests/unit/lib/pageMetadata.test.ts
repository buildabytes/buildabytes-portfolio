import { describe, expect, it } from 'vitest';
import { pageMetadata } from '@/lib/pageMetadata';

describe('pageMetadata', () => {
  const meta = pageMetadata({ title: 'Story', description: 'About the story.', path: '/story' });

  it('gives the page its own canonical URL', () => {
    expect(meta.alternates?.canonical).toBe('/story');
  });

  it('carries the title and description into the share tags', () => {
    expect(meta.title).toBe('Story');
    expect(meta.openGraph?.title).toBe('Story — Divya Flick');
    expect(meta.openGraph?.url).toBe('/story');
    expect(meta.twitter?.description).toBe('About the story.');
  });

  it('keeps the site share image on inner pages', () => {
    const expected = [expect.objectContaining({ url: '/opengraph-image.png', width: 1200 })];
    expect(meta.openGraph?.images).toEqual(expected);
    expect(meta.twitter?.images).toEqual(expected);
  });
});
