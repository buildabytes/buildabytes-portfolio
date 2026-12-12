import type { StoryCard } from '@/types/content';

/**
 * The short version of the story, shown as cards at the top of the
 * story page. Most cards jump to a chapter in StorySection.
 */
export const STORY_CARDS = [
  {
    title: 'Copilot Experiences',
    text: "At Microsoft I build the shared shell of the Microsoft 365 Copilot app, a micro-frontend (MFE) platform. It lets separate teams ship their own features without breaking each other's.",
    href: '#copilot',
    cta: 'Read more',
  },
  {
    title: 'Agents at work',
    text: 'I turn what I know about that platform into skills for AI agents, so reviews, on-call diagnosis and onboarding go faster for the whole team.',
    href: '#agents',
    cta: 'Read more',
  },
  {
    title: 'buildabytes',
    text: 'On my own time I build agents and apps under the name buildabytes. A few recent ones: a job hunt assistant and a travel planner.',
    href: '/projects',
    cta: 'See the projects',
  },
  {
    title: 'At home',
    text: "Home is Atlanta. Off the clock I'm learning my most important subject yet: how to be a mom to my daughter.",
    href: '#home',
    cta: 'Read more',
  },
] as const satisfies ReadonlyArray<StoryCard>;
