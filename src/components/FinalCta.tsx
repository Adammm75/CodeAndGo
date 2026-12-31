import Link from 'next/link';

import { site } from '@/data/site';

import styles from './FinalCta.module.css';
import { ArrowRight, Phone, WhatsApp } from './Icons';
import { LogoMark } from './LogoMark';
import { Reveal } from './Reveal';
import { SplitTitle } from './SplitTitle';

/** Dernier appel avant le pied de page : trois façons de nous joindre. */
export function FinalCta() {
  return (
    <section
      className={`section--night section--panel ${styles.section}`}
      aria-labelledby="cta-titre"
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <SplitTitle id="cta-titre" className={`display ${styles.title}`}>
            Un projet en tête{'\u00a0'}? <span className="gradient-text">Go.</span>
          </SplitTitle>

          <Reveal className={styles.actions} delay={120}>
            <a
              href={site.contact.whatsappHref}
              className="btn btn--whatsapp"
              target="_blank"
              rel="noreferrer noopener"
            >
              <WhatsApp width={24} height={24} />
              Écrire sur WhatsApp
            </a>
            <Link href="/devis" className="btn btn--primary">
              Mon devis gratuit
              <ArrowRight />
            </Link>
          </Reveal>

          <Reveal delay={180}>
            <a href={site.contact.phoneHref} className={styles.phone} data-scene>
              <span className={styles.ring}>
                <Phone width={22} height={22} />
              </span>
              {site.contact.phone.replace(/ /g, '\u00a0')}
            </a>
          </Reveal>
        </div>

        <LogoMark draw className={styles.mark} />
      </div>
    </section>
  );
}
