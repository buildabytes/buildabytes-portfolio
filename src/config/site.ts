/**
 * Single source of truth for site-wide identity.
 * Used by metadata, JSON-LD schema, and components.
 */
export const SITE = {
  name: 'Divya Flick',
  role: 'Software Engineer at Microsoft',
  tagline:
    "I'm a software engineer in Atlanta. I've spent more than ten years building for the web. These days I work on the Microsoft 365 Copilot app and teach AI agents to help with the job.",
  url: 'https://divyaflick.com',
  email: 'hello@divyaflick.com',
  emailAlt: 'hello@buildabytes.net',
  github: 'https://github.com/buildabytes',
  linkedin: 'https://www.linkedin.com/in/divyajose',
  location: 'Atlanta, Georgia',
  locality: 'Atlanta',
  region: 'GA',
  countryCode: 'US',
  description:
    'The story of Divya Flick, a software engineer in Atlanta: building the shell and micro-frontend platform of the Microsoft 365 Copilot app, teaching AI agents to help, and building her own projects at buildabytes.',
} as const;

export type Site = typeof SITE;
