import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import HomePage from '@/app/page';
import { NAV } from '@/config/nav';
import { STORY_CARDS } from '@/content';

describe('HomePage', () => {
  it('renders the hero greeting as the page heading', () => {
    render(<HomePage />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Hi, I’m Divya');
  });

  it('renders the main landmarks', () => {
    render(<HomePage />);
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: /primary/i })).toBeInTheDocument();
  });

  it('gives every nav item a section to land on', () => {
    const { container } = render(<HomePage />);
    for (const item of NAV) {
      expect(container.querySelector(`#${item.id}`)).not.toBeNull();
    }
  });

  it('links every story card to an element that exists', () => {
    const { container } = render(<HomePage />);
    const cards = screen.getByRole('region', { name: /the short version/i });
    for (const card of STORY_CARDS) {
      expect(within(cards).getByRole('heading', { name: card.title })).toBeInTheDocument();
      expect(container.querySelector(`#${card.target}`)).not.toBeNull();
    }
  });

  it('tells the story newest first', () => {
    render(<HomePage />);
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
