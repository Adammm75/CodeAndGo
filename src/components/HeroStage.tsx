'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

import styles from './HeroStage.module.css';
import { Browser, PhoneFrame } from './Mockups';

export type StageItem = {
  readonly slug: string;
  readonly title: string;
  readonly kind: string;
  readonly host: string;
  readonly desktop: string;
  readonly mobile: string;
};

const SLIDE_MS = 6000;

/**
 * Vitrine du premier écran : les sites réellement en ligne défilent sur un
 * ordinateur et un téléphone. La rotation s'arrête au survol, hors de l'écran,
 * à la demande (bouton pause) et avec « réduire les animations ».
 */
export function HeroStage({ items }: { items: readonly StageItem[] }) {
  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(true);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(true);
    const element = root.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry) setVisible(entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const show = (index: number) => {
    if (index === current) return;
    setPrevious(current);
    setCurrent(index);
  };

  const running = playing && visible && !hover;

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => {
      setPrevious(current);
      setCurrent((current + 1) % items.length);
    }, SLIDE_MS);
    return () => window.clearTimeout(id);
  }, [running, current, items.length]);

  const item = items[current];
  if (!item) return null;

  const state = (index: number) =>
    index === current
      ? previous === null
        ? styles.first
        : styles.active
      : index === previous
        ? styles.previous
        : styles.hidden;

  return (
    <div
      ref={root}
      className={`${styles.stage} ${running ? styles.running : ''}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className={styles.devices}>
        <Browser host={item.host} className={styles.browser}>
          {items.map((entry, index) => (
            <div key={entry.slug} className={`${styles.slide} ${state(index)}`}>
              <Image
                src={entry.desktop}
                alt=""
                width={1600}
                height={1000}
                priority={index === 0}
                sizes="(min-width: 1000px) 60vw, 100vw"
              />
            </div>
          ))}
        </Browser>

        <PhoneFrame className={styles.phone}>
          {items.map((entry, index) => (
            <div key={entry.slug} className={`${styles.slide} ${state(index)}`}>
              <Image
                src={entry.mobile}
                alt=""
                width={560}
                height={3015}
                priority={index === 0}
                className={styles.pan}
                sizes="240px"
              />
            </div>
          ))}
        </PhoneFrame>
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.toggle}
          onClick={() => setPlaying((value) => !value)}
          aria-label={playing ? 'Mettre le défilé en pause' : 'Relancer le défilé'}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
            {playing ? <path d="M2 1h3v10H2zM7 1h3v10H7z" /> : <path d="M2.5 1l8 5-8 5z" />}
          </svg>
        </button>
        <div className={styles.dots}>
          {items.map((entry, index) => (
            <button
              key={entry.slug}
              type="button"
              className={`${styles.dot} ${index === current ? styles.dotOn : ''}`}
              onClick={() => show(index)}
              aria-label={`Afficher ${entry.title}`}
              aria-current={index === current ? 'true' : undefined}
            />
          ))}
        </div>
        <p key={item.slug} className={styles.caption}>
          <strong>{item.title}</strong>
          <span>, {item.kind}</span>
        </p>
      </div>
    </div>
  );
}
