import { useId } from 'react';

import styles from './LogoMark.module.css';

type Props = {
  className?: string;
  /** Trace le logo à l'écran quand il apparaît, au lieu de l'afficher d'un bloc. */
  draw?: boolean;
  /** Nom lu par les lecteurs d'écran ; sans lui, le logo est décoratif. */
  title?: string;
};

/**
 * Le logo CodeAndGo en vectoriel : `</>`, cadre ouvert, « CG », traits de
 * vitesse. Le « C » suit la couleur du texte (blanc sur la nuit, encre sur
 * clair) ; tout le reste garde ses couleurs.
 */
export function LogoMark({ className = '', draw = false, title }: Props) {
  // Un identifiant par exemplaire : un dégradé partagé disparaît dès que le
  // premier exemplaire de la page est masqué.
  const id = `cg${useId().replace(/[^a-zA-Z0-9]/g, '')}`;

  return (
    <svg
      viewBox="146 370 794 340"
      className={`${styles.mark} ${draw ? `reveal ${styles.draw}` : ''} ${className}`}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient
          id={`${id}f`}
          gradientUnits="userSpaceOnUse"
          x1="296"
          y1="384"
          x2="816"
          y2="696"
        >
          <stop stopColor="#22d3ee" />
          <stop offset=".5" stopColor="#3b82f6" />
          <stop offset="1" stopColor="#a855f7" />
        </linearGradient>
        <linearGradient
          id={`${id}g`}
          gradientUnits="userSpaceOnUse"
          x1="560"
          y1="450"
          x2="750"
          y2="640"
        >
          <stop stopColor="#22d3ee" />
          <stop offset=".5" stopColor="#3b82f6" />
          <stop offset="1" stopColor="#a855f7" />
        </linearGradient>
      </defs>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="12">
        <path className={styles.tag} stroke="#22d3ee" d="M190 508L158 540L190 572" />
        <path className={styles.tag} stroke="#3b82f6" d="M225 498L207 582" />
        <path className={styles.tag} stroke="#a855f7" d="M237 508L269 540L237 572" />
        <path
          className={styles.frame}
          pathLength="1"
          stroke={`url(#${id}f)`}
          strokeWidth="17.5"
          d="M816 384H371A75 75 0 0 0 296 459V621A75 75 0 0 0 371 696H816"
        />
        <g className={styles.lines} stroke="#9061f6">
          <path d="M792 496.5H900" />
          <path d="M792 540H928" opacity=".8" />
          <path d="M792 583H880" opacity=".55" />
        </g>
      </g>
      <path
        className={styles.letter}
        fill="currentColor"
        d="M551.5 456L513.5 492C470.5 459.1 406.9 492.3 400.7 544.9C393.7 603.5 453.8 613 495 587.5L518.8 624.5C493.4 641.8 462.6 653 431.5 649.8C378.9 644.4 345.5 597.6 352.6 546.1C364.5 459.7 479.6 389.4 551.5 456Z"
      />
      <path
        className={styles.letter}
        fill={`url(#${id}g)`}
        d="M742 456L704 492C655.1 455.6 584.7 500.6 591.2 558.3C595.5 596.3 636.3 610.1 668.5 597C685.3 590.2 696.9 578.2 707.5 563.8L655 563.8L664 516L769.5 516C762.2 550.6 754.1 581 728.8 607.3C677.5 660.5 571.1 673.5 546.1 588.9C515.2 484.6 657.7 381.6 742 456Z"
      />
    </svg>
  );
}
