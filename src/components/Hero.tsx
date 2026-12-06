import Image from 'next/image';
import type { CSSProperties } from 'react';
import Link from 'next/link';

import { plans } from '@/data/pricing';
import { site } from '@/data/site';

import { ArrowRight, Check } from './Icons';
import styles from './Hero.module.css';

const promises = [
  'Devis gratuit sous 24 h',
  `Sites dès ${plans[0]?.priceFrom ?? '230 €'}`,
  'Paiement en plusieurs fois',
];

export function Hero() {
  return (
    <section className={`section--dark ${styles.hero}`} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className="badge-dot enter">{site.availability}</p>

          <h1
            id="hero-title"
            className={`display enter ${styles.title}`}
            style={{ '--enter-delay': '80ms' } as CSSProperties}
          >
            Votre site, votre app, votre IA. <span className="accent-serif">Clés en main.</span>
          </h1>

          <p
            className={`lead enter ${styles.intro}`}
            style={{ '--enter-delay': '160ms' } as CSSProperties}
          >
            Sites internet, applications mobiles, automatisations IA et référencement, pour les
            indépendants, commerces et PME.
          </p>

          <div
            className={`enter ${styles.actions}`}
            style={{ '--enter-delay': '240ms' } as CSSProperties}
          >
            <Link href="/devis" className="btn btn--primary">
              Devis gratuit en 30 s
              <ArrowRight />
            </Link>
            <Link href="#services" className="btn btn--ghost">
              Voir les services
            </Link>
          </div>

          <ul
            className={`enter ${styles.promises}`}
            style={{ '--enter-delay': '320ms' } as CSSProperties}
          >
            {promises.map((text) => (
              <li key={text}>
                <Check width={16} height={16} aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </div>

        <figure
          className={`enter ${styles.visual}`}
          style={{ '--enter-delay': '200ms' } as CSSProperties}
        >
          <div className={`photo ${styles.photo}`}>
            <Image
              src="/images/hero-services.webp"
              alt="Dans son café, une gérante découvre son nouveau site sur un ordinateur portable avec le développeur qui l’a conçu."
              width={1600}
              height={1200}
              priority
              sizes="(max-width: 900px) 100vw, 560px"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
