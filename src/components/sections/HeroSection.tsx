import { Fade } from '@/components/client/Fade';
import { SITE } from '@/config/site';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';

export function HeroSection() {
  return (
    <section
      aria-label="Introduction"
      className="relative isolate overflow-hidden [background-image:radial-gradient(var(--grid-dot-color)_1px,transparent_1px)] [background-size:22px_22px] px-[5vw] pt-[132px] pb-[56px] md:pb-[72px]"
    >
      <div className="mx-auto grid max-w-[1280px] gap-x-12 gap-y-7 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <Fade delay={120} className="md:order-last">
          <Image
            src="/images/divya-flick.jpg"
            alt="Divya Flick smiling outdoors in front of pink azaleas"
            width={960}
            height={1200}
            priority
            sizes="(min-width: 768px) 320px, 112px"
            className="border-line size-28 rounded-md border object-cover object-[50%_22%] md:h-[400px] md:w-[320px]"
          />
        </Fade>
        <div>
          <Fade
            as="h1"
            variant="wipe"
            delay={80}
            className="text-[clamp(3.2rem,10vw,6.6rem)] leading-[0.95] font-medium tracking-[-0.035em]"
          >
            Hi, I&rsquo;m Divya
            <span
              className="bg-acid ml-[0.12em] inline-block size-[0.18em] align-baseline"
              aria-hidden="true"
            />
          </Fade>

          <Fade
            as="p"
            delay={200}
            className="text-ink mt-7 max-w-[36ch] text-[1.3rem] leading-[1.5] md:text-[1.45rem]"
          >
            {SITE.tagline}
          </Fade>

          <Fade delay={300} className="mt-9 flex flex-wrap gap-3">
            <a
              href={SITE.github}
              target="_blank"
              rel="noreferrer"
              className="group bg-acid text-paper inline-flex items-center gap-2 rounded-md px-5 py-3 text-[0.85rem] font-medium tracking-[-0.005em] no-underline transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_-8px_rgba(190,242,100,0.55)]"
            >
              GitHub
              <ArrowUpRight
                size={16}
                strokeWidth={2.4}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <a
              href={`mailto:${SITE.email}`}
              className="border-line bg-surface text-ink hover:border-acid/40 hover:text-acid inline-flex items-center gap-2 rounded-md border px-5 py-3 text-[0.85rem] font-medium no-underline transition-colors duration-200"
            >
              Email
              <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </a>

            {/* Résumé button removed until public/resume.pdf is in place. */}
          </Fade>
        </div>
      </div>
    </section>
  );
}
