'use client';

import { ThemeToggle } from '@/components/client/ThemeToggle';
import { useScrolled } from '@/components/client/useScrolled';
import { NAV } from '@/config/nav';
import { SITE } from '@/config/site';
import { cn } from '@/lib/cn';
import { padNum } from '@/lib/format';
import { Github, Linkedin } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Nav() {
  const scrolled = useScrolled(12);
  const pathname = usePathname();

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-x-2 px-[5vw] transition-[background,padding,border-color,backdrop-filter] duration-300 sm:gap-x-4',
        scrolled
          ? 'border-line bg-paper/85 border-b py-[13px] backdrop-blur-md'
          : 'border-b border-transparent py-[19px]',
      )}
    >
      <Link
        href="/"
        className="text-ink flex shrink-0 items-center gap-1.5 text-[0.78rem] font-extrabold tracking-[-0.01em] uppercase no-underline sm:gap-2 sm:text-[0.9rem]"
      >
        {SITE.name}
        <span className="bg-acid hidden size-2 min-[360px]:inline-block" aria-hidden="true" />
      </Link>

      <nav className="flex gap-2 sm:gap-[30px]" aria-label="Primary">
        {NAV.map((item, i) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                '-my-2.5 flex items-baseline gap-1.5 py-2.5 text-[0.7rem] font-semibold tracking-[0.01em] uppercase no-underline transition-colors duration-200 sm:text-[0.8rem]',
                isActive ? 'text-acid' : 'text-ink hover:text-acid',
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  'hidden font-mono text-[0.6rem] font-normal md:inline',
                  isActive ? 'text-acid' : 'text-mute',
                )}
              >
                {padNum(i + 1)}
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-[13px]">
        <ThemeToggle />
        <a
          href={SITE.github}
          aria-label="GitHub profile"
          target="_blank"
          rel="noreferrer"
          className="text-ink hover:text-acid hidden leading-none transition-colors md:inline"
        >
          <Github size={17} strokeWidth={1.7} aria-hidden="true" />
        </a>
        <a
          href={SITE.linkedin}
          aria-label="LinkedIn profile"
          target="_blank"
          rel="noreferrer"
          className="text-ink hover:text-acid hidden leading-none transition-colors md:inline"
        >
          <Linkedin size={17} strokeWidth={1.7} aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
