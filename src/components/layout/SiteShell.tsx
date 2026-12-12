import { Footer } from '@/components/layout/Footer';
import { Nav } from '@/components/layout/Nav';
import type { ReactNode } from 'react';

/** The frame every page shares: nav on top, footer below. */
export function SiteShell({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className="flex min-h-screen flex-col">
      <Nav />
      <main id="main" tabIndex={-1} className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
