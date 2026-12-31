import type { CSSProperties } from 'react';

import { site } from '@/data/site';

import { Bands } from './Bands';
import { WhatsApp } from './Icons';
import styles from './PhoneBand.module.css';
import { SplitTitle } from './SplitTitle';

/** Numéro en très grand, sur toute la largeur : l'appel est le geste principal. */
export function PhoneBand() {
  return (
    <section className={`section--brand ${styles.band}`} aria-labelledby="appel-titre">
      <Bands />
      <div className={`container ${styles.inner}`}>
        <div className={styles.head}>
          <SplitTitle id="appel-titre" className="h2">
            Une question{'\u00a0'}? Appelez.
          </SplitTitle>
          <a
            href={site.contact.whatsappHref}
            className={`btn ${styles.whatsapp}`}
            target="_blank"
            rel="noreferrer noopener"
          >
            <WhatsApp />
            Ou sur WhatsApp
          </a>
        </div>
        <a
          href={site.contact.phoneHref}
          className={`split split--view ${styles.number}`}
          aria-label={`Appeler le ${site.contact.phone}`}
        >
          {site.contact.phone.split(' ').map((pair, index) => (
            <span className="sw" key={index} aria-hidden="true">
              <span style={{ '--i': index * 2 } as CSSProperties}>{pair}</span>
            </span>
          ))}
        </a>
      </div>
    </section>
  );
}
