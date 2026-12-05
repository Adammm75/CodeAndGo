import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';

import styles from './PageHeader.module.css';

const delay = (ms: number) => ({ '--enter-delay': `${ms}ms` }) as CSSProperties;

type Crumb = { label: string; href: string };

type Props = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  breadcrumb?: readonly Crumb[];
  children?: ReactNode;
};

/** En-tête commun aux pages intérieures. */
export function PageHeader({ eyebrow, title, lead, breadcrumb, children }: Props) {
  return (
    <header className={`section--dark ${styles.header}`}>
      <div className={`container ${styles.inner}`}>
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

        <p className="eyebrow enter">{eyebrow}</p>
        <h1 className={`display enter ${styles.title}`} style={delay(60)}>
          {title}
        </h1>
        {lead ? (
          <p className={`lead enter ${styles.lead}`} style={delay(120)}>
            {lead}
          </p>
        ) : null}
        {children ? (
          <div className={`enter ${styles.extra}`} style={delay(180)}>
            {children}
          </div>
        ) : null}
      </div>
    </header>
  );
}
