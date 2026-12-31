'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from 'react';

import { CodeBlock } from './CodeBlock';
import styles from './HeroStage.module.css';

export type StageView = {
  readonly id: string;
  readonly label: string;
  readonly code: string;
  readonly result: ReactNode;
};

/** Position du curseur, en % depuis la gauche : code à gauche, résultat à droite. */
const REST = 38;
const OPEN = 14;
const ALL_CODE = 118;
const MIN = 8;
const MAX = 92;
const HOLD_MS = 7000;
const COVER_MS = 700;
const OPEN_MS = 2600;

const clamp = (value: number) => Math.max(MIN, Math.min(MAX, value));

/**
 * « Code | Go » : à gauche du trait incliné, le code ; à droite, ce qu'il
 * donne. Le trait se tire à la souris, au doigt ou aux flèches du clavier. Entre
 * deux exemples, le code recouvre tout, se partage l'écran avec le résultat,
 * puis lui laisse la place.
 */
export function HeroStage({ views }: { views: readonly StageView[] }) {
  const [current, setCurrent] = useState(0);
  const [split, setSplit] = useState(REST);
  const [dragging, setDragging] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const timer = useRef(0);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPlaying(true);
      timer.current = window.setTimeout(() => setSplit(OPEN), OPEN_MS);
    }
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry) setVisible(entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const show = useCallback(
    (index: number) => {
      const view = views[index];
      if (!view) return;
      window.clearTimeout(timer.current);
      setSplit(ALL_CODE);
      timer.current = window.setTimeout(() => {
        setCurrent(index);
        root.current?.closest('[data-hero]')?.setAttribute('data-view', view.id);
        timer.current = window.setTimeout(() => {
          setSplit(REST);
          timer.current = window.setTimeout(() => setSplit(OPEN), OPEN_MS);
        }, 380);
      }, COVER_MS);
    },
    [views],
  );

  const running = playing && visible && !hover && !dragging;

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => show((current + 1) % views.length), HOLD_MS);
    return () => window.clearTimeout(id);
  }, [running, current, show, views.length]);

  const follow = (event: PointerEvent) => {
    const box = stage.current?.getBoundingClientRect();
    if (!box) return;
    // Le trait est incliné : on corrige selon la hauteur du doigt.
    const lean = (0.5 - (event.clientY - box.top) / box.height) * box.height * 0.194;
    setSplit(clamp(((event.clientX - lean - box.left) / box.width) * 100));
  };

  const take = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    window.clearTimeout(timer.current);
    event.currentTarget.setPointerCapture(event.pointerId);
    setPlaying(false);
    setDragging(true);
    if (event.pointerType === 'mouse') follow(event);
  };

  return (
    <div
      ref={root}
      className={`open-frame ${styles.root}`}
      onPointerEnter={(event) => event.pointerType === 'mouse' && setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      <div className={styles.tabs} role="group" aria-label="Exemples de réalisations">
        {views.map((view, index) => (
          <button
            key={view.id}
            type="button"
            className={styles.tab}
            aria-pressed={index === current}
            onClick={() => {
              setPlaying(false);
              if (index !== current) show(index);
            }}
          >
            {view.label}
          </button>
        ))}
        <button
          type="button"
          className={styles.play}
          onClick={() => setPlaying((value) => !value)}
          aria-label={playing ? 'Mettre en pause' : 'Relancer le défilement'}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            {playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M5 2.5v11l8-5.5z" />}
          </svg>
        </button>
      </div>

      <div
        ref={stage}
        className={`${styles.stage} ${dragging ? styles.dragging : ''}`}
        style={{ '--p': split } as CSSProperties}
        onPointerDown={take}
        onPointerMove={(event) => dragging && follow(event)}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
      >
        {views.map((view, index) => (
          <div
            key={view.id}
            className={`${styles.view} ${index === current ? styles.current : ''}`}
            aria-hidden="true"
          >
            <div className={styles.result}>{view.result}</div>
            <div className={styles.code}>
              <CodeBlock code={view.code} />
            </div>
          </div>
        ))}

        <div className={styles.divider}>
          <span className={styles.handle} aria-hidden="true">
            <svg
              width="34"
              height="22"
              viewBox="0 0 34 22"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 4l-6 7 6 7M25 4l6 7-6 7M19.5 3l-5 16" />
            </svg>
          </span>
        </div>
        <input
          type="range"
          min={MIN}
          max={MAX}
          value={Math.round(clamp(split))}
          className={styles.range}
          aria-label="Comparer le code et le résultat"
          aria-valuetext={`${Math.round(clamp(split))} % de code`}
          onChange={(event) => {
            window.clearTimeout(timer.current);
            setPlaying(false);
            setSplit(Number(event.target.value));
          }}
        />
      </div>
    </div>
  );
}
