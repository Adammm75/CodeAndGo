import Image from 'next/image';
import Link from 'next/link';

import { site } from '@/data/site';

import { Reveal } from './Reveal';
import { ArrowRight, Mail, Phone, WhatsApp } from './Icons';
import styles from './FinalCta.module.css';

export function FinalCta() {
  return (
    <section className={`section--dark ${styles.section}`} aria-labelledby="cta-titre">
      <div className={`container ${styles.inner}`}>
        <Reveal className={styles.copy}>
          <p className="eyebrow">Prochaine étape</p>

          <h2 id="cta-titre" className={`h2 ${styles.title}`}>
            Parlons de votre site autour d’un <span className="accent-serif">premier échange.</span>
          </h2>

          <p className={`lead ${styles.text}`}>
            Vingt minutes suffisent pour clarifier le besoin, le budget et la meilleure manière
            d’avancer. Le devis qui suit est gratuit et sans engagement.
          </p>

          <div className={styles.actions}>
            <Link href="/devis" className="btn btn--primary">
              Demander un devis
              <ArrowRight />
            </Link>
            <a
              href={site.contact.whatsappHref}
              className="btn btn--whatsapp"
              target="_blank"
              rel="noreferrer noopener"
            >
              <WhatsApp />
              WhatsApp
            </a>
          </div>

          <ul className={styles.alts}>
            <li className={styles.alt}>
              <Phone className={styles.altIcon} />
              <a href={site.contact.phoneHref} className={styles.altLink}>
                {site.contact.phone}
              </a>
            </li>
            <li className={styles.alt}>
              <Mail className={styles.altIcon} />
              <a href={site.contact.emailHref} className={styles.altLink}>
                {site.contact.email}
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal className={`photo ${styles.photo}`} delay={120}>
          <Image
            src="/images/rencontre.webp"
            alt="Un premier rendez-vous en terrasse de café : un ordinateur ouvert, un carnet de croquis et deux expressos."
            width={1600}
            height={1062}
            sizes="(min-width: 900px) 45vw, 100vw"
          />
        </Reveal>
      </div>
    </section>
  );
}
