import { ArrowLink } from '@/components/ui/ArrowLink';
import { SITE } from '@/config/site';
import type { ReactNode } from 'react';

type ContactBlockProps = Readonly<{ id: string; title: string; children: ReactNode }>;

function ContactBlock({ id, title, children }: ContactBlockProps) {
  return (
    <section
      aria-labelledby={`${id}-heading`}
      className="border-faint grid gap-x-10 gap-y-3 border-t py-10 md:grid-cols-[180px_minmax(0,1fr)]"
    >
      <h2
        id={`${id}-heading`}
        className="text-mute pt-1.5 font-mono text-[0.74rem] font-normal tracking-[0.08em] uppercase"
      >
        {title}
      </h2>
      <div className="flex max-w-[60ch] flex-col gap-4 text-[1.15rem] leading-[1.6]">
        {children}
      </div>
    </section>
  );
}

/** The ways to reach Divya, one block per channel. */
export function ContactSection() {
  return (
    <div className="mx-auto max-w-[1280px] px-[5vw] pb-[56px]">
      <ContactBlock id="email" title="Email">
        <p>The best way to reach me. It comes straight to my inbox.</p>
        <a
          href={`mailto:${SITE.email}`}
          className="border-acid text-ink hover:text-acid self-start border-b-[3px] pb-1 text-[clamp(1.3rem,5vw,2.2rem)] font-medium tracking-[-0.02em] break-all no-underline transition-colors"
        >
          {SITE.email}
        </a>
      </ContactBlock>

      <ContactBlock id="linkedin" title="LinkedIn">
        <p>For work history, or if you&rsquo;d rather message me there.</p>
        <ArrowLink href={SITE.linkedin} external>
          Connect
        </ArrowLink>
      </ContactBlock>

      <ContactBlock id="github" title="GitHub">
        <p>The code behind the buildabytes projects and this site.</p>
        <ArrowLink href={SITE.github} external>
          buildabytes
        </ArrowLink>
      </ContactBlock>
    </div>
  );
}
