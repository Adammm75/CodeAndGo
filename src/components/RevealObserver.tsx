'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

declare global {
  interface Window {
    __revealReady?: boolean;
  }
}

const TARGETS = ['.reveal', '.split--view', '.roll']
  .map((selector) => `${selector}:not(.is-visible)`)
  .join(',');

/**
 * Révèle les blocs, les titres et les nombres quand ils entrent dans l'écran,
 * et met en route les petites scènes `[data-scene]` tant qu'elles sont
 * visibles. Relancé à chaque changement de route.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    window.__revealReady = true;
    const pending = Array.from(document.querySelectorAll<HTMLElement>(TARGETS));
    const scenes = Array.from(document.querySelectorAll<HTMLElement>('[data-scene]'));

    if (!('IntersectionObserver' in window)) {
      pending.forEach((element) => element.classList.add('is-visible'));
      scenes.forEach((element) => element.classList.add('is-on'));
      return;
    }

    document.documentElement.classList.add('js');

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
    const sceneObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle('is-on', entry.isIntersecting);
        }
      },
      { threshold: 0.25 },
    );

    pending.forEach((element) => observer.observe(element));
    scenes.forEach((element) => sceneObserver.observe(element));
    return () => {
      observer.disconnect();
      sceneObserver.disconnect();
    };
  }, [pathname]);

  return null;
}
