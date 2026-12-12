import { SITE } from '@/config/site';
import type { Project } from '@/types/content';

/** Work projects, newest first. Each links to its chapter of the story. */
export const WORK_PROJECTS = [
  {
    id: 'agent-skills',
    meta: 'Microsoft · 2026 – now',
    title: 'Agent skills for the Copilot platform',
    text: 'Review and audit skills the team runs before code merges.',
    href: '/story#agents',
    cta: 'Read the story',
    external: false,
  },
  {
    id: 'copilot-shell',
    meta: 'Microsoft · 2025 – now',
    title: 'Copilot app shell',
    text: 'The shared host that lets separate teams ship into one app.',
    href: '/story#copilot',
    cta: 'Read the story',
    external: false,
  },
  {
    id: 'designer-deep-links',
    meta: 'Microsoft · 2022 – 2024',
    title: 'Deep links for Designer',
    text: 'One contract so 11 AI editing features open the same way from anywhere.',
    href: '/story#ai-hub-designer',
    cta: 'Read the story',
    external: false,
  },
  {
    id: 'savvas-microfrontends',
    meta: 'Savvas Learning · 2019 – 2022',
    title: 'Microfrontends for the classroom',
    text: 'New features with Stencil.js, without reworking the old codebase.',
    href: '/story#savvas-pearson',
    cta: 'Read the story',
    external: false,
  },
] as const satisfies ReadonlyArray<Project>;

/** Side projects built under the buildabytes name. */
export const SIDE_PROJECTS = [
  {
    id: 'job-hunt-assistant',
    meta: 'buildabytes · Side project',
    title: 'Job Hunt Assistant',
    text: 'A small crew of agents that reads federal job postings and drafts the application.',
    href: `${SITE.github}/job-hunt-assistant`,
    cta: 'View on GitHub',
    external: true,
  },
  {
    id: 'travel-planner',
    meta: 'buildabytes · Side project',
    title: 'Travel Planner',
    text: 'Specialist agents for flights, hotels, attractions and weather, and a planner to combine them.',
    href: `${SITE.github}/travel-planner`,
    cta: 'View on GitHub',
    external: true,
  },
  {
    id: 'this-website',
    meta: 'buildabytes · Side project',
    title: 'This website',
    text: 'Designed and built by me, with the source and its tests in the open.',
    href: `${SITE.github}/buildabytes-portfolio`,
    cta: 'View on GitHub',
    external: true,
  },
] as const satisfies ReadonlyArray<Project>;

/** The three projects named on the home page. */
export const SELECT_PROJECTS = [
  WORK_PROJECTS[1],
  WORK_PROJECTS[0],
  SIDE_PROJECTS[0],
] as const satisfies ReadonlyArray<Project>;
