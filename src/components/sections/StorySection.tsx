import {
  LoaderRequestsFigure,
  ReviewGapsFigure,
  SharedHostFigure,
} from '@/components/ui/StoryFigures';
import { SITE } from '@/config/site';
import type { ReactNode } from 'react';

type ChapterProps = Readonly<{
  id: string;
  /** Years or place, shown in the left rail */
  when: string;
  title: string;
  children: ReactNode;
}>;

function Chapter({ id, when, title, children }: ChapterProps) {
  return (
    <article
      id={id}
      className="border-faint grid scroll-mt-[76px] gap-x-10 gap-y-2 border-t py-11 md:grid-cols-[180px_minmax(0,1fr)]"
    >
      <p className="text-mute pt-2 font-mono text-[0.74rem] tracking-[0.08em] uppercase">{when}</p>
      <div className="flex max-w-[66ch] flex-col gap-[1.1rem] text-[1.12rem] leading-[1.65]">
        <h3 className="text-[clamp(1.7rem,4.5vw,2.3rem)] leading-[1.1] font-extrabold tracking-[-0.02em] text-balance">
          {title}
        </h3>
        {children}
      </div>
    </article>
  );
}

function TextLink({ href, children }: Readonly<{ href: string; children: ReactNode }>) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="border-acid text-ink hover:text-acid border-b-2 no-underline transition-colors"
    >
      {children}
    </a>
  );
}

/**
 * The whole story, newest first. Plain first-person prose, one idea
 * per chapter. Keep résumé bullets on the résumé.
 */
export function StorySection() {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="mx-auto max-w-[1280px] scroll-mt-[60px] px-[5vw] pt-[24px] pb-[56px]"
    >
      <h2 id="story-heading" className="mb-6 text-base font-extrabold tracking-[0.03em] uppercase">
        The whole story
      </h2>

      <Chapter id="copilot" when="2025 – now" title="Copilot Experiences">
        <p>
          The Microsoft 365 Copilot app is built by many teams. Each one owns a feature, and each
          feature ships on its own schedule. That setup is called micro-frontends, or MFEs: small,
          separately built pieces of one app. My work is the part in the middle: the shell that
          hosts those pieces, and the rules for how they plug in.
        </p>
        <h4 className="pt-2 text-[1.25rem] leading-[1.2] font-bold">The Copilot app shell</h4>
        <p>
          The shell is the thin frame around every feature: the navigation, the layout, and the one
          place where a feature mounts. The page you&rsquo;re on decides which feature loads. The
          shell is small on purpose. It holds no feature logic, so a team can change their feature
          without touching it.
        </p>
        <p>
          I wrote the architecture design for that shell and the contract every MFE follows. A
          feature says up front what it needs, such as sign-in, theme or navigation, and the shell
          checks it before anything loads. Each feature gets only what it asked for, and loses that
          access when it leaves the page. If something doesn&rsquo;t match, it fails safely: the
          shell shows a fallback instead of a broken page.
        </p>
        <p>
          I brought the Health feature into the app, then worked with partner teams to bring in
          Autopilot in small, reviewable layers.
        </p>
        <SharedHostFigure />
        <p>
          A platform is hard to run if you can&rsquo;t see it. So I built the dashboard and
          telemetry that show each time a feature tries to load, how long it takes to paint, and why
          it failed when it does. Rolling Health out to production depended on it.
        </p>
        <p>
          For the people on call, I wrote the troubleshooting guides, a runbook for debugging
          accounts, and a 28-checkpoint loading checklist. Together they give a responder a
          repeatable path from an alert to the evidence, the owner and the fix.
        </p>
        <p>
          My favorite small win: a cold load of Health used to make six redundant loader requests.
          Now it makes none.
        </p>
        <LoaderRequestsFigure />
      </Chapter>

      <Chapter id="agents" when="2026 – now" title="Agents at work">
        <p>
          This year I started packaging what I know about the platform into skills that AI agents
          can use.
        </p>
        <p>
          The team uses a skill called{' '}
          <code className="bg-surface rounded-[3px] px-1.5 py-0.5 font-mono text-[0.88em]">
            mfe-review
          </code>{' '}
          as its check before code merges, and so do partner engineers on Health and Autopilot. I
          made it better by closing the gaps that showed up in real reviews.
        </p>
        <ReviewGapsFigure />
        <p>
          I added a skill that audits which bundles and network requests each route loads, so an
          unexpected download gets caught before it ships. I also added safeguards so an AI review
          only posts when someone opts in, and only against the exact code it read.
        </p>
        <p>
          Now I&rsquo;m building a harness that hands agents the platform&rsquo;s contracts, rules
          and telemetry, with the least access they need. The goal is faster onboarding for partner
          teams and faster diagnosis for whoever is on call.
        </p>
      </Chapter>

      <Chapter id="ai-hub-designer" when="2022 – 2025" title="AI Hub and Designer">
        <p>
          Before the shell, I worked on AI Hub. I led the move to Relay and GraphQL for how its
          views fetch data. Then I ran a learning series on both across teams, so other React
          developers could get up to speed faster.
        </p>
        <p>
          Before that came Microsoft Designer, where I started at Microsoft in January 2022. I led
          the React build of the category carousel on the Designer homepage, which made templates
          easier to find.
        </p>
        <p>
          I also designed the contracts for deep linking 11 AI editing features, including Edit
          Image, Remove Background and Generative Erase. Wherever you opened one from, it worked the
          same way.
        </p>
      </Chapter>

      <Chapter id="savvas-pearson" when="2016 – 2022" title="Savvas and Pearson">
        <p>
          Before Microsoft, I spent almost six years in EdTech, at Savvas Learning and before that
          at Pearson, building platforms used by millions of students.
        </p>
        <p>
          At Savvas I led LTI-A design and development across a seven-person team, and what we added
          cut customer wait time by 95%. I also brought in micro-frontends, using Stencil.js, so we
          could build new things without reworking the old codebase. It was a real lift at first and
          it paid off later. It&rsquo;s the same idea I work on at Microsoft today.
        </p>
        <p>
          At Pearson I built the Rubrics service and an event notification system. I also automated
          an accessibility fix that cut the time developers spent on it by 70%.
        </p>
      </Chapter>

      <Chapter id="start" when="2008 – 2016" title="Where I started">
        <p>
          My first jobs out of school were in enterprise software, at NetDocuments and Cisco. I
          built an automation framework for a contact-center routing platform and worked on the Java
          layer of a system that predicted how to manage email. They were my first look at how large
          systems hold together.
        </p>
        <p>
          Before that I studied computer science at Mumbai University, then moved to Texas for a
          master&rsquo;s at UT Arlington. That&rsquo;s where I built recommendation systems and
          search engines, and where I first got hooked on machine learning.
        </p>
      </Chapter>

      <Chapter id="projects" when="On my own time" title="buildabytes">
        <p>
          buildabytes is where I build for myself. The name is a nod to Build-A-Bear: instead of
          stuffing plush toys, I build software byte by byte.
        </p>
        <p>
          A few recent projects. A{' '}
          <TextLink href={`${SITE.github}/job-hunt-assistant`}>job hunt assistant</TextLink>, where
          a small crew of agents pulls federal job postings, ranks them against a résumé and drafts
          the application. A{' '}
          <TextLink href={`${SITE.github}/travel-planner`}>travel planner</TextLink>, where
          specialist agents handle flights, hotels, attractions and weather and a planner puts the
          trip together. And this website!
        </p>
        <p>
          There&rsquo;s more on <TextLink href={SITE.github}>GitHub</TextLink>.
        </p>
      </Chapter>

      <Chapter id="home" when={SITE.location} title="Home">
        <p>
          Home is Atlanta. Off the clock, I&rsquo;m learning my most important subject yet: how to
          be a mom to my daughter. It&rsquo;s humbling, joyful, and the best kind of hard.
        </p>
      </Chapter>
    </section>
  );
}
