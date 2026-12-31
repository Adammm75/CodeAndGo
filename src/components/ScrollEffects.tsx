'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Deux effets liés au défilement, regroupés dans un seul écouteur :
 * `--progress` (0 à 1) pour le filet de lecture sous l'en-tête, et `--k` sur
 * les cartes d'une pile `[data-stack]`, qui reculent quand la suivante arrive.
 */
export function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cards = calm
      ? []
      : Array.from(document.querySelectorAll<HTMLElement>('[data-stack] > *'));
    let frame = 0;

    const update = () => {
      frame = 0;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty('--progress', max > 0 ? (window.scrollY / max).toFixed(4) : '0');

      const boxes = cards.map((card) => card.getBoundingClientRect());
      cards.forEach((card, index) => {
        const box = boxes[index];
        const next = boxes[index + 1];
        if (!box || !next) return;
        const covered = 1 - (next.top - box.top) / Math.max(1, box.height);
        card.style.setProperty('--k', Math.max(0, Math.min(1, covered)).toFixed(3));
      });
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
    };
  }, [pathname]);

  return null;
}
