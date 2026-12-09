import type { NavItem } from '@/types/content';

export const NAV: ReadonlyArray<NavItem> = [
  { id: 'story', label: 'Story' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const;
