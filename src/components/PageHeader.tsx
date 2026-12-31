import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';

import { Backdrop } from './Backdrop';
import styles from './PageHeader.module.css';
import { SplitTitle } from './SplitTitle';

const delay = (ms: number) => ({ '--enter-delay': `${ms}ms` }) as CSSProperties;

type Crumb = { label: string; href: string };

type Props = {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  breadcrumb?: readonly Crumb[];
  children?: ReactNode;
  /** Colonne de droite : l'en-tête passe alors en deux colonnes. */
  side?: ReactNode;
  /** Laisse de la place en bas pour des cartes à cheval sur la nuit. */
  overlap?: boolean;
  /** Couleurs propres à la page (fiche d'un projet) : `--glow-a`, `--glow-b`. */
  style?: CSSProperties;
};

/** En-tête commun aux pages intérieures. */
export function PageHeader({
  eyebrow,
  title,
  lead,
  breadcrumb,
  children,
  side,
  overlap,
  style,
}: Props) {
  return (
    <header
      className={`section--night ${styles.header} ${overlap ? styles.overlap : ''}`}
      style={style}
    >
      {side ? null : <Backdrop />}
      <div className={`container ${side ? styles.columns : ''}`}>
        <div className={styles.inner}>
          {breadcrumb && breadcrumb.length > 0 ? (
            <nav aria-label="Fil d’Ariane" className={styles.breadcrumb}>
              <ol className={styles.crumbs}>
                {breadcrumb.map((crumb, index) => (
                  <li key={crumb.href} className={styles.crumb}>
                    {index < breadcrumb.length - 1 ? (
                      <>
                        <Link href={crumb.href} className={styles.crumbLink}>
                          {crumb.label}
                        </Link>
                        <span aria-hidden="true" className={styles.crumbSep}>
                          /
                        </span>
                      </>
                    ) : (
                      <span aria-current="page" className={styles.crumbCurrent}>
                        {crumb.label}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          {eyebrow ? <p className="eyebrow enter">{eyebrow}</p> : null}
          <SplitTitle as="h1" now className={`display ${side ? styles.titleSide : styles.title}`}>
            {title}
          </SplitTitle>
          {lead ? (
            <p className={`lead enter ${styles.lead}`} style={delay(220)}>
              {lead}
            </p>
          ) : null}
          {children ? (
            <div className={`enter ${styles.extra}`} style={delay(300)}>
              {children}
            </div>
          ) : null}
        </div>
        {side ? (
          <div className={`enter ${styles.side}`} style={delay(160)}>
            {side}
          </div>
        ) : null}
      </div>
    </header>
  );
}
