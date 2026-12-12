import { Fade } from '@/components/client/Fade';
import { SkylineIntro } from '@/components/client/SkylineIntro';
import { SITE } from '@/config/site';

/** Home page opening: name and one line, over the skyline scene. */
export function HeroSection() {
  return (
    <SkylineIntro>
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
    </SkylineIntro>
  );
}
