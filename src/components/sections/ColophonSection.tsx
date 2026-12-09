import { Fade } from '@/components/client/Fade';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SITE } from '@/config/site';
import { METRICS } from '@/content';
import { ArrowUpRight } from 'lucide-react';

const SCORES = [
  { key: 'Performance', value: METRICS.performance },
  { key: 'Accessibility', value: METRICS.accessibility },
  { key: 'Best Practices', value: METRICS.bestPractices },
  { key: 'SEO', value: METRICS.seo },
] as const;

const VITALS = [
  { key: 'LCP', value: METRICS.lcp },
  { key: 'CLS', value: METRICS.cls },
  { key: 'INP', value: METRICS.inp },
  { key: 'Total weight', value: `${METRICS.totalKb} KB` },
  { key: 'JS shipped', value: `${METRICS.jsKb} KB` },
  { key: 'Measured', value: METRICS.measuredAt },
] as const;

const STACK = [
  { key: 'Stack', value: 'Next.js · React · TypeScript · Tailwind' },
  { key: 'Rendering', value: 'Static-rendered, minimal client JS' },
  { key: 'Typefaces', value: 'Archivo & IBM Plex Mono, self-hosted' },
  { key: 'Hosting', value: 'Vercel, edge-delivered' },
  {
    key: 'Accessibility',
    value: 'WCAG AA · keyboard-navigable · honors reduced-motion',
  },
  {
    key: 'Performance',
    value: 'Live PageSpeed report',
    href: `https://pagespeed.web.dev/analysis?url=${SITE.url}`,
  },
  {
    key: 'Source',
    value: 'View on GitHub',
    href: `${SITE.github}/buildabytes-portfolio`,
  },
  { key: 'Privacy', value: 'No cookies, no trackers, no analytics' },
] as const;

export function ColophonSection() {
  return (
    <section className="mx-auto max-w-[1280px] px-[5vw] py-[56px]">
      <SectionHeading title="Colophon" />

      <Fade
        as="p"
        delay={60}
        className="text-grey mb-[30px] max-w-[54ch] text-[1.12rem] leading-[1.5]"
      >
        This site is itself a work sample — built to be fast, accessible, and measurable. The
        numbers below are public; re-run them yourself.
      </Fade>

      {/* Score cards */}
      <Fade
        delay={100}
        className="border-line bg-surface/30 grid grid-cols-1 rounded-sm border sm:grid-cols-2 lg:grid-cols-4"
      >
        {SCORES.map((s, i) => (
          <div
            key={s.key}
            className={`relative flex flex-wrap items-baseline gap-1.5 p-[22px_18px] ${
              i < SCORES.length - 1 ? 'border-faint border-r max-sm:border-r-0 max-sm:border-b' : ''
            }`}
          >
            <span className="bg-acid/30 absolute inset-x-[18px] bottom-2 h-px" aria-hidden="true" />
            <span className="text-acid mb-1.5 basis-full font-mono text-[0.63rem] tracking-[0.07em] uppercase">
              {s.key}
            </span>
            <span className="text-ink text-[2.4rem] leading-none font-medium tracking-[-0.03em]">
              {s.value}
            </span>
            <span className="text-mute font-mono text-[0.78rem]">/100</span>
          </div>
        ))}
      </Fade>

      {/* Core Web Vitals strip */}
      <Fade
        delay={140}
        className="border-line bg-surface/30 mt-[-1px] mb-7 grid grid-cols-2 border sm:grid-cols-3 lg:grid-cols-6"
      >
        {VITALS.map((v, i) => (
          <div
            key={v.key}
            className={`flex flex-col gap-1 p-[14px_14px] ${
              (i + 1) % 6 !== 0 ? 'border-faint border-r' : ''
            }`}
          >
            <span className="text-mute font-mono text-[0.6rem] tracking-[0.07em] uppercase">
              {v.key}
            </span>
            <span className="text-ink font-mono text-[0.92rem] font-medium">{v.value}</span>
          </div>
        ))}
      </Fade>

      {/* Stack */}
      <dl className="border-line grid grid-cols-1 border-t sm:grid-cols-2 lg:grid-cols-4">
        {STACK.map((c, i) => (
          <Fade key={c.key} delay={i * 35} className="border-faint border-r border-b p-[18px_16px]">
            <dt className="text-acid mb-2.5 font-mono text-[0.63rem] tracking-[0.07em] uppercase">
              {c.key}
            </dt>
            <dd className="text-ink text-[0.92rem] leading-[1.4] font-medium">
              {'href' in c && c.href ? (
                <a
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  className="border-acid text-ink hover:text-acid inline-flex items-center gap-1.5 border-b pb-0.5 no-underline transition-colors"
                >
                  {c.value}
                  <ArrowUpRight size={12} strokeWidth={2.4} aria-hidden="true" />
                </a>
              ) : (
                c.value
              )}
            </dd>
          </Fade>
        ))}
      </dl>
    </section>
  );
}
