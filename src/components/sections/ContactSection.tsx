import { Fade } from '@/components/client/Fade';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SITE } from '@/config/site';
import { Github, Linkedin, Mail } from 'lucide-react';

export function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-[1280px] scroll-mt-[60px] px-[5vw] py-[56px]">
      <SectionHeading title="Contact" />

      <Fade
        as="h2"
        variant="wipe"
        className="text-ink text-[clamp(2.8rem,9vw,6.4rem)] leading-[0.92] font-medium tracking-[-0.035em]"
      >
        Let&rsquo;s build
        <br />
        something
        <span
          className="bg-acid ml-[0.12em] inline-block size-[0.16em] align-baseline"
          aria-hidden="true"
        />
      </Fade>

      <Fade
        as="p"
        delay={140}
        className="border-line text-grey mt-[26px] max-w-[40ch] border-t pt-[22px] text-[1.1rem]"
      >
        I plan to keep building where platforms and AI agents meet. If you&rsquo;re working on
        something like that, say hello.
      </Fade>

      <Fade delay={210} className="mt-[26px]">
        <a
          href={`mailto:${SITE.email}`}
          className="border-acid text-ink hover:text-acid inline-block border-b-[3px] pb-1 text-[clamp(1.4rem,4.5vw,2.6rem)] font-medium tracking-[-0.02em] no-underline transition-colors"
        >
          {SITE.email}
        </a>
        <span className="text-mute mx-3.5 align-[12px] font-mono text-[0.82rem]">or</span>
        <a
          href={`mailto:${SITE.emailAlt}`}
          className="border-line text-grey hover:border-acid hover:text-acid inline-block border-b pb-[3px] align-[8px] font-mono text-[clamp(0.95rem,2vw,1.15rem)] font-medium no-underline transition-[color,border-color]"
        >
          {SITE.emailAlt}
        </a>
      </Fade>

      <Fade delay={290} className="mt-9 flex flex-wrap gap-[26px]">
        <a
          href={SITE.linkedin}
          target="_blank"
          rel="noreferrer"
          className="text-grey hover:text-acid inline-flex items-center gap-2 font-mono text-[0.82rem] font-medium tracking-[0.02em] uppercase no-underline transition-colors"
        >
          <Linkedin size={16} strokeWidth={1.8} aria-hidden="true" /> LinkedIn
        </a>
        <a
          href={SITE.github}
          target="_blank"
          rel="noreferrer"
          className="text-grey hover:text-acid inline-flex items-center gap-2 font-mono text-[0.82rem] font-medium tracking-[0.02em] uppercase no-underline transition-colors"
        >
          <Github size={16} strokeWidth={1.8} aria-hidden="true" /> buildabytes
        </a>
        <a
          href={`mailto:${SITE.email}`}
          className="text-grey hover:text-acid inline-flex items-center gap-2 font-mono text-[0.82rem] font-medium tracking-[0.02em] uppercase no-underline transition-colors"
        >
          <Mail size={16} strokeWidth={1.8} aria-hidden="true" /> Email
        </a>
      </Fade>
    </section>
  );
}
