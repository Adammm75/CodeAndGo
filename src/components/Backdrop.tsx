import styles from './Backdrop.module.css';

/** Le cadre et les traits du logo, en très grand et en filigrane. */
export function Backdrop({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="287 375 660 330"
      preserveAspectRatio="xMaxYMid"
      className={`${styles.backdrop} ${className}`}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path
        strokeWidth="2.4"
        d="M816 384H371A75 75 0 0 0 296 459V621A75 75 0 0 0 371 696H816"
        pathLength="1"
        className={styles.frame}
      />
      <g strokeWidth="2.4" className={styles.lines}>
        <path d="M792 496.5H900" />
        <path d="M792 540H928" />
        <path d="M792 583H880" />
      </g>
    </svg>
  );
}
