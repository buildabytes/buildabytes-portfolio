import { Fade } from '@/components/client/Fade';
import { SITE } from '@/config/site';
import Image from 'next/image';

/** Home page hero: name, one line, and a photo. */
export function HeroSection() {
  return (
    <section
      aria-label="Introduction"
      className="relative isolate overflow-hidden [background-image:radial-gradient(var(--grid-dot-color)_1px,transparent_1px)] [background-size:22px_22px] px-[5vw] pt-[132px] pb-[56px] md:pb-[72px]"
    >
      <div className="mx-auto grid max-w-[1280px] gap-x-12 gap-y-7 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <Fade delay={120} className="md:order-last">
          <Image
            src="/images/divya-flick-overlook.jpg"
            alt="Divya Flick at a stone overlook above a tree-lined avenue and a city skyline"
            width={695}
            height={869}
            priority
            sizes="(min-width: 768px) 320px, 176px"
            className="border-line aspect-[4/5] w-44 rounded-md border object-cover md:w-[320px]"
          />
        </Fade>
        <div>
          <Fade
            as="h1"
            variant="wipe"
            delay={80}
            className="text-[clamp(3.2rem,10vw,6.6rem)] leading-[0.95] font-medium tracking-[-0.035em]"
          >
            {SITE.name}
            <span
              className="bg-acid ml-[0.12em] inline-block size-[0.18em] align-baseline"
              aria-hidden="true"
            />
          </Fade>

          <Fade
            as="p"
            delay={200}
            className="text-ink mt-7 max-w-[30ch] text-[1.3rem] leading-[1.5] md:text-[1.45rem]"
          >
            Based in {SITE.locality}. Software engineer at Microsoft, working on the Microsoft 365
            Copilot app.
          </Fade>
        </div>
      </div>
    </section>
  );
}
