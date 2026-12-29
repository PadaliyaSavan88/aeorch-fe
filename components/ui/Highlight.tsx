'use client';

import { useEffect, useState, type ReactNode } from 'react';

const SEEN_KEY = 'aeorch-highlight-wipe';

/*
 * The marker. Wrap one phrase: in a page's main heading, the points a fix is worth, the
 * reader's own row, or the recommended plan. Always yellow behind dark text, in both themes.
 *
 * `animate` is for the main heading on Home only: the marker wipes in once per visit, and not
 * at all under prefers-reduced-motion (handled in CSS).
 */
export function Highlight({ children, animate = false }: { children: ReactNode; animate?: boolean }) {
  const [wipe, setWipe] = useState<'pending' | 'run' | undefined>(animate ? 'pending' : undefined);

  useEffect(() => {
    if (!animate) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === '1';
      sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      seen = true;
    }
    setWipe(seen ? undefined : 'run');
  }, [animate]);

  return (
    <span className="hl" data-wipe={wipe}>
      {children}
    </span>
  );
}
