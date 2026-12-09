/**
 * Domain types for site content.
 * Runtime arrays in src/content/ use `satisfies` to enforce these.
 */

export type StoryCard = Readonly<{
  title: string;
  text: string;
  /** id of the element the card jumps to */
  target: string;
  cta: string;
}>;

export type Metrics = Readonly<{
  performance: number;
  accessibility: number;
  bestPractices: number;
  seo: number;
  lcp: string;
  cls: string;
  inp: string;
  totalKb: number;
  jsKb: number;
  measuredAt: string;
}>;

export type NavItem = Readonly<{
  id: string;
  label: string;
}>;
