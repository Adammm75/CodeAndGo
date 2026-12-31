'use client';

import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type CSSProperties } from 'react';

import styles from './PageTransition.module.css';

type Phase = 'idle' | 'closing' | 'opening';

const CLOSE_MS = 460;
const HOLD_MS = 180;
const OPEN_MS = 620;
/** Au-delà, on rouvre quoi qu'il arrive : la page ne reste jamais couverte. */
const LIMIT_MS = 6000;

type Props = {
  /** Nom écrit sur le rideau, par chemin de destination. */
  labels: Readonly<Record<string, string>>;
};

/**
 * Transition entre deux pages : des bandes obliques, à la pente du logo,
 * balaient l'écran pendant que le nom de la page suivante s'écrit.
 *
 * Seuls les clics simples sur un lien interne vers une AUTRE page sont pris en
 * charge. Tout le reste (nouvel onglet, ancre, téléchargement, retour arrière,
 * mouvement réduit) garde le comportement normal du navigateur.
 */
export function PageTransition({ labels }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>('idle');
  const [label, setLabel] = useState('');
  const busy = useRef(false);
  const covered = useRef(false);
  const timers = useRef<number[]>([]);

  const later = (run: () => void, delay: number) => {
    timers.current.push(window.setTimeout(run, delay));
  };

  const open = useRef(() => {});
  open.current = () => {
    if (!covered.current) return;
    covered.current = false;
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    document.documentElement.classList.remove('cg-covered');
    setPhase('opening');
    later(() => {
      busy.current = false;
      setPhase('idle');
    }, OPEN_MS);
  };

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = (event.target as Element | null)?.closest?.('a[href]');
      if (!(link instanceof HTMLAnchorElement)) return;
      if ((link.target && link.target !== '_self') || link.hasAttribute('download')) return;

      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) {
        return;
      }
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      // Le clic est pris en capture : le lien Next voit l'évènement annulé et
      // laisse le rideau déclencher lui-même la navigation.
      event.preventDefault();
      if (busy.current) return;
      busy.current = true;

      const target = `${url.pathname}${url.search}${url.hash}`;
      router.prefetch(target);
      setLabel(labels[url.pathname] ?? 'CodeAndGo');
      setPhase('closing');

      later(() => {
        covered.current = true;
        document.documentElement.classList.add('cg-covered');
        router.push(target);
        later(() => open.current(), LIMIT_MS);
      }, CLOSE_MS);
    };

    window.addEventListener('click', onClick, true);
    return () => window.removeEventListener('click', onClick, true);
  }, [router, labels]);

  // La nouvelle page est en place : on laisse le nom se lire, puis on ouvre.
  useEffect(() => {
    if (!covered.current) return;
    const id = window.setTimeout(() => open.current(), HOLD_MS);
    return () => window.clearTimeout(id);
  }, [pathname]);

  useEffect(
    () => () => {
      timers.current.forEach((id) => window.clearTimeout(id));
      document.documentElement.classList.remove('cg-covered');
    },
    [],
  );

  if (phase === 'idle') return null;

  return (
    <div className={`${styles.curtain} ${styles[phase]}`} aria-hidden="true">
      <span className={`${styles.band} ${styles.cyan}`} />
      <span className={`${styles.band} ${styles.violet}`} />
      <span className={`${styles.band} ${styles.blue}`} />
      <span className={`${styles.band} ${styles.navy}`} />
      <div className={styles.label}>
        <Image src="/brand/logo-circle.webp" alt="" width={72} height={72} unoptimized />
        <p className={styles.word}>
          {label.split(' ').map((word, w, words) => {
            const start = words.slice(0, w).join(' ').length;
            return (
              <span className={styles.group} key={`${word}-${w}`}>
                {word.split('').map((letter, i) => (
                  <span className={styles.letter} key={i}>
                    <span style={{ '--i': start + i } as CSSProperties}>{letter}</span>
                  </span>
                ))}
              </span>
            );
          })}
        </p>
      </div>
    </div>
  );
}
