import type { StoryCard } from '@/types/content';

/**
 * The short version of the story, shown as cards under the hero.
 * Each card jumps to the chapter with the matching id in StorySection.
 */
export const STORY_CARDS = [
  {
    title: 'Copilot Experiences',
    text: "At Microsoft I build the shared shell of the Microsoft 365 Copilot app, a micro-frontend (MFE) platform. It lets separate teams ship their own features without breaking each other's.",
    target: 'copilot',
    cta: 'Read more',
  },
  {
    title: 'Agents at work',
    text: 'I turn what I know about that platform into skills for AI agents, so reviews, on-call diagnosis and onboarding go faster for the whole team.',
    target: 'agents',
    cta: 'Read more',
  },
  {
    title: 'buildabytes',
    text: 'On my own time I build agents and apps under the name buildabytes. A few recent ones: a job hunt assistant and a travel planner.',
    target: 'projects',
    cta: 'Read more',
  },
  {
    title: 'At home',
    text: "Home is Atlanta. Off the clock I'm learning my most important subject yet: how to be a mom to my daughter.",
    target: 'home',
    cta: 'Read more',
  },
  {
    title: 'The long version',
    text: 'Keep scrolling to read the whole story.',
    target: 'story',
    cta: 'Read on',
  },
] as const satisfies ReadonlyArray<StoryCard>;
