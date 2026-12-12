import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ColophonPage from '@/app/colophon/page';
import ContactPage from '@/app/contact/page';
import HomePage from '@/app/page';
import ProjectsPage from '@/app/projects/page';
import sitemap from '@/app/sitemap';
import StoryPage from '@/app/story/page';
import { NAV } from '@/config/nav';
import { SITE } from '@/config/site';
import { SELECT_PROJECTS, SIDE_PROJECTS, STORY_CARDS, WORK_PROJECTS } from '@/content';

const PAGES = [
  { name: 'home', Page: HomePage, heading: SITE.name },
  { name: 'story', Page: StoryPage, heading: 'My story' },
  { name: 'projects', Page: ProjectsPage, heading: 'Select projects' },
  { name: 'contact', Page: ContactPage, heading: 'Say hello' },
  { name: 'colophon', Page: ColophonPage, heading: 'How this site is built' },
] as const;

describe.each(PAGES)('$name page', ({ Page, heading }) => {
  it('has one page heading', () => {
    render(<Page />);
    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(heading);
  });

  it('shares the site frame', () => {
    render(<Page />);
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('links to every page from the primary nav', () => {
    render(<Page />);
    const nav = screen.getByRole('navigation', { name: /primary/i });
    for (const item of NAV) {
      expect(within(nav).getByRole('link', { name: item.label })).toHaveAttribute(
        'href',
        item.href,
      );
    }
  });
});

describe('home page', () => {
  it('points to the story, projects and contact pages', () => {
    render(<HomePage />);
    expect(screen.getByRole('link', { name: /read my story/i })).toHaveAttribute('href', '/story');
    expect(screen.getByRole('link', { name: /see all projects/i })).toHaveAttribute(
      'href',
      '/projects',
    );
    expect(screen.getByRole('link', { name: /say hello/i })).toHaveAttribute('href', '/contact');
  });

  it('names the select projects and links each to its entry', () => {
    render(<HomePage />);
    for (const project of SELECT_PROJECTS) {
      expect(screen.getByRole('link', { name: project.title })).toHaveAttribute(
        'href',
        `/projects#${project.id}`,
      );
    }
  });

  it('keeps the long story off the home page', () => {
    render(<HomePage />);
    expect(screen.queryByRole('region', { name: /the whole story/i })).toBeNull();
  });
});

describe('story page', () => {
  it('sends every in-page card to a chapter that exists', () => {
    const { container } = render(<StoryPage />);
    const cards = screen.getByRole('region', { name: /the short version/i });
    for (const card of STORY_CARDS) {
      expect(within(cards).getByRole('heading', { name: card.title })).toBeInTheDocument();
      if (card.href.startsWith('#')) {
        expect(container.querySelector(card.href)).not.toBeNull();
      }
    }
  });

  it('tells the story newest first', () => {
    render(<StoryPage />);
    const story = screen.getByRole('region', { name: /the whole story/i });
    const titles = within(story)
      .getAllByRole('heading', { level: 3 })
      .map((heading) => heading.textContent);
    expect(titles).toEqual([
      'Copilot Experiences',
      'Agents at work',
      'AI Hub and Designer',
      'Savvas and Pearson',
      'Where I started',
      'buildabytes',
      'Home',
    ]);
  });
});

describe('projects page', () => {
  it('lists every project under an id the home page can link to', () => {
    const { container } = render(<ProjectsPage />);
    for (const project of [...WORK_PROJECTS, ...SIDE_PROJECTS]) {
      const entry = container.querySelector(`#${project.id}`);
      expect(entry).not.toBeNull();
      expect(entry).toHaveTextContent(project.title);
    }
  });

  it('opens outside links in a new tab and keeps story links on the site', () => {
    render(<ProjectsPage />);
    for (const link of screen.getAllByRole('link', { name: /view on github/i })) {
      expect(link).toHaveAttribute('target', '_blank');
    }
    for (const link of screen.getAllByRole('link', { name: /read the story/i })) {
      expect(link).not.toHaveAttribute('target');
      expect(link.getAttribute('href')).toMatch(/^\/story#/);
    }
  });

  it('links story projects only to chapters that exist', () => {
    const { container } = render(<StoryPage />);
    for (const project of WORK_PROJECTS) {
      const anchor = project.href.slice(project.href.indexOf('#'));
      expect(container.querySelector(anchor)).not.toBeNull();
    }
  });
});

describe('contact page', () => {
  it('offers email, LinkedIn and GitHub', () => {
    render(<ContactPage />);
    expect(screen.getByRole('link', { name: SITE.email })).toHaveAttribute(
      'href',
      `mailto:${SITE.email}`,
    );
    expect(screen.getByRole('link', { name: /connect/i })).toHaveAttribute('href', SITE.linkedin);
    expect(screen.getByRole('link', { name: /^buildabytes/i })).toHaveAttribute(
      'href',
      SITE.github,
    );
  });
});

describe('sitemap', () => {
  it('lists the home page and every nav page', () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toContain(SITE.url);
    for (const item of NAV) {
      expect(urls).toContain(`${SITE.url}${item.href}`);
    }
  });
});
