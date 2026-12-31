import Image from 'next/image';
import Link from 'next/link';

import { site } from '@/data/site';

import { Bands } from './Bands';
import styles from './FinalCta.module.css';
import { ArrowRight, WhatsApp } from './Icons';
import { Reveal } from './Reveal';
import { SplitTitle } from './SplitTitle';

export function FinalCta() {
  return (
    <section className={`section--brand ${styles.section}`} aria-labelledby="cta-titre">
      <Bands />
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <SplitTitle id="cta-titre" className={`display ${styles.title}`}>
            Un projet en tête{'\u00a0'}? Parlons-en.
          </SplitTitle>

          <Reveal className={styles.actions} delay={120}>
            <Link href="/devis" className="btn btn--primary">
              Mon devis gratuit
              <ArrowRight />
            </Link>
            <a
              href={site.contact.whatsappHref}
              className={`btn ${styles.whatsapp}`}
              target="_blank"
              rel="noreferrer noopener"
            >
              <WhatsApp />
              WhatsApp
            </a>
          </Reveal>

          <Reveal as="p" className={styles.text} delay={180}>
            Ou appelez le{' '}
            <a href={site.contact.phoneHref} className={styles.phone}>
              {site.contact.phone.replace(/ /g, '\u00a0')}
            </a>
          </Reveal>
        </div>

        <Reveal className={`photo ${styles.photo}`} delay={120}>
          <Image
            src="/images/rencontre.webp"
            alt="Un premier rendez-vous en terrasse de café : une commerçante et un designer échangent autour d’un ordinateur, d’un carnet de croquis et de deux expressos."
            width={1600}
            height={1062}
            sizes="(min-width: 900px) 45vw, 100vw"
          />
        </Reveal>
      </div>
    </section>
  );
}
