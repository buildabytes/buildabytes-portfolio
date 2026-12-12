import { ArrowLink } from '@/components/ui/ArrowLink';
import { SITE } from '@/config/site';
import { SELECT_PROJECTS } from '@/content';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

type HomeBlockProps = Readonly<{ id: string; title: string; children: ReactNode }>;

function HomeBlock({ id, title, children }: HomeBlockProps) {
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
      <div className="flex max-w-[60ch] flex-col gap-5 text-[1.15rem] leading-[1.6]">
        {children}
      </div>
    </section>
  );
}

/**
 * Everything under the home page hero: a short pointer to each of the
 * other pages. The detail lives on those pages, not here.
 */
export function HomeSections() {
  return (
    <div className="bg-paper relative mx-auto max-w-[1280px] px-[5vw] pb-[56px]">
      <HomeBlock id="story" title="Story">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <Image
            src="/images/divya-flick-overlook.jpg"
            alt="Divya Flick at a stone overlook, with trees and city towers behind her"
            width={492}
            height={615}
            sizes="176px"
            className="border-line aspect-[4/5] w-36 shrink-0 rounded-md border object-cover sm:order-last sm:w-44"
          />
          <div className="flex flex-col gap-5">
            <p>
              I build the shared pieces that let many teams ship into one app, and lately I teach AI
              agents to help with that work. On my own time I build projects as buildabytes, and
              I&rsquo;m learning how to be a mom.
            </p>
            <ArrowLink href="/story">Read my story</ArrowLink>
          </div>
        </div>
      </HomeBlock>

      <HomeBlock id="projects" title="Select projects">
        <ul className="flex flex-col">
          {SELECT_PROJECTS.map((project) => (
            <li key={project.id} className="border-faint border-b first:border-t">
              <Link
                href={`/projects#${project.id}`}
                className="text-ink hover:text-acid block py-3 text-[1.25rem] font-bold tracking-[-0.01em] no-underline transition-colors"
              >
                {project.title}
              </Link>
            </li>
          ))}
        </ul>
        <ArrowLink href="/projects">See all projects</ArrowLink>
      </HomeBlock>

      <HomeBlock id="contact" title="Contact">
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <ArrowLink href="/contact">Say hello</ArrowLink>
          <ArrowLink href={SITE.linkedin} external>
            LinkedIn
          </ArrowLink>
          <ArrowLink href={SITE.github} external>
            GitHub
          </ArrowLink>
        </div>
      </HomeBlock>
    </div>
  );
}
