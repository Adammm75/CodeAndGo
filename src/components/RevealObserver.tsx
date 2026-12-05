'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

declare global {
  interface Window {
    __revealReady?: boolean;
  }
}

/**
 * Révèle les éléments `.reveal` quand ils entrent dans l'écran. Un seul
 * observateur pour toute la page, relancé à chaque changement de route.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    window.__revealReady = true;
    const root = document.documentElement;
    const pending = Array.from(document.querySelectorAll<HTMLElement>('.reveal:not(.is-visible)'));

    if (!('IntersectionObserver' in window)) {
      pending.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    root.classList.add('js');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    pending.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
