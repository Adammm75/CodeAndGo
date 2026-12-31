import styles from './Bands.module.css';

/** Bandes obliques à la pente du « G » du logo, en fond des aplats bleus. */
export function Bands() {
  return (
    <div className={styles.bands} aria-hidden="true">
      <span className={styles.light} />
      <span className={styles.cyan} />
      <span className={styles.deep} />
      <span className={styles.violet} />
    </div>
  );
}
