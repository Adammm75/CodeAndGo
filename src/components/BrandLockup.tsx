import Link from 'next/link';

import { site } from '@/data/site';

import styles from './BrandLockup.module.css';
import { LogoMark } from './LogoMark';

type Props = {
  /** `full` ajoute la baseline sous le nom. */
  variant?: 'compact' | 'full';
};

/** Logo et nom. « Code » droit, « Go » incliné : la même règle que « CG ». */
export function BrandLockup({ variant = 'compact' }: Props) {
  return (
    <Link href="/" className={styles.lockup} aria-label={`${site.name} — retour à l’accueil`}>
      <LogoMark className={styles.mark} />
      <span className={styles.text}>
        <span className={styles.name}>
          CodeAnd<span className={styles.go}>Go</span>
        </span>
        {variant === 'full' ? <span className={styles.baseline}>{site.tagline}</span> : null}
      </span>
    </Link>
  );
}
