/**
 * Domain types for site content.
 * Runtime arrays in src/content/ use `satisfies` to enforce these.
 */

export type StoryCard = Readonly<{
  title: string;
  text: string;
  /** Where the card goes: an anchor on the story page or another route */
  href: string;
  cta: string;
}>;

export type Project = Readonly<{
  /** Anchor id on the projects page */
  id: string;
  /** Where it was built and when, e.g. "Microsoft · 2025 – now" */
  meta: string;
  title: string;
  /** One sentence */
  text: string;
  href: string;
  cta: string;
  /** True when href leaves the site */
  external: boolean;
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
  /** Route path, e.g. "/story" */
  href: string;
  label: string;
}>;
