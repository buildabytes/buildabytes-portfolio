import type { NavItem } from '@/types/content';

export const NAV: ReadonlyArray<NavItem> = [
  { href: '/story', label: 'Story' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
] as const;
