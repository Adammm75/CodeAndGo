import type { ReactNode } from 'react';

import styles from './Mockups.module.css';

/** Cadre de navigateur sobre. L'intérieur est décoratif. */
export function Browser({
  host,
  children,
  className = '',
}: {
  host: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`${styles.browser} ${className}`} aria-hidden="true">
      <div className={styles.bar}>
        <span className={styles.dots}>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.host}>{host}</span>
      </div>
      <div className={styles.page}>{children}</div>
    </div>
  );
}

/** Cadre de téléphone, aux proportions d'un écran actuel. */
export function PhoneFrame({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`${styles.phone} ${className}`} aria-hidden="true">
      <div className={styles.screen}>{children}</div>
    </div>
  );
}
