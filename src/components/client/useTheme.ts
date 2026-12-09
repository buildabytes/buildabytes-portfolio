'use client';

import { useCallback, useSyncExternalStore } from 'react';

export type Theme = 'light' | 'dark';
const STORAGE_KEY = 'theme';
const SERVER_THEME: Theme = 'dark';

function readTheme(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

function subscribe(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  return () => observer.disconnect();
}

/**
 * Reads and writes the user's theme preference.
 *
 * The <html data-theme="..."> attribute is the source of truth. It is
 * set synchronously by the no-flash script in layout.tsx, which avoids
 * the "wrong theme briefly visible" flash. The hook subscribes to that
 * attribute, so the server render uses a fixed value and the client
 * picks up the real one after hydration without a mismatch.
 */
export function useTheme(): { theme: Theme; toggle: () => void } {
  const theme = useSyncExternalStore(subscribe, readTheme, () => SERVER_THEME);

  const toggle = useCallback(() => {
    const next: Theme = readTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // localStorage can throw in private browsing — that's fine, we
      // just lose persistence for the session.
    }
  }, []);

  return { theme, toggle };
}
