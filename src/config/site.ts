/**
 * Single source of truth for site-wide identity.
 * Used by metadata, JSON-LD schema, and components.
 */
export const SITE = {
  name: 'Divya Flick',
  /** An earlier name some profiles still use. Tells search engines both are one person. */
  alternateName: 'Divya Jose',
  role: 'Software Engineer at Microsoft',
  jobTitle: 'Software Engineer',
  tagline:
    "I'm a software engineer in Atlanta. I've spent more than ten years building for the web. These days I work on the Microsoft 365 Copilot app and teach AI agents to help with the job.",
  /** The address the site is served from. The bare domain redirects here. */
  url: 'https://www.divyaflick.com',
  image: '/images/divya-flick.jpg',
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
  knowsAbout: [
    'React',
    'TypeScript',
    'Micro-frontends',
    'GraphQL',
    'Relay',
    'Frontend architecture',
    'Web accessibility',
    'AI agents',
  ],
} as const;

export type Site = typeof SITE;
