'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import styles from './PageTransition.module.css';

/** Au-delà, le filet s'efface quoi qu'il arrive. */
const LIMIT_MS = 6000;

/**
 * Changement de page, volontairement discret : un filet aux couleurs du logo
 * file en haut de l'écran, puis la nouvelle page glisse en place en un tiers
 * de seconde. La navigation elle-même n'est ni bloquée ni retardée.
 */
export function PageTransition() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);
  const previous = useRef(pathname);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = (event.target as Element | null)?.closest?.('a[href]');
      if (!(link instanceof HTMLAnchorElement)) return;
      if ((link.target && link.target !== '_self') || link.hasAttribute('download')) return;

      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) {
        return;
      }
      setLoading(true);
    };

    window.addEventListener('click', onClick, true);
    return () => window.removeEventListener('click', onClick, true);
  }, []);

  useEffect(() => {
    if (!loading) return;
    const id = window.setTimeout(() => setLoading(false), LIMIT_MS);
    return () => window.clearTimeout(id);
  }, [loading]);

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    setLoading(false);

    const main = document.getElementById('contenu');
    if (!main) return;
    main.classList.add('is-entering');
    const done = () => main.classList.remove('is-entering');
    const id = window.setTimeout(done, 420);
    return () => {
      window.clearTimeout(id);
      done();
    };
  }, [pathname]);

  return <span className={`${styles.line} ${loading ? styles.running : ''}`} aria-hidden="true" />;
}
