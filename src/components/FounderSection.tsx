import Image from 'next/image';
import Link from 'next/link';

import { site } from '@/data/site';

import { ArrowRight, Mail, Phone } from './Icons';
import styles from './FounderSection.module.css';

const commitments = [
  'Un interlocuteur unique, du premier échange à la mise en ligne',
  'Des décisions expliquées, jamais imposées',
  'Des étapes visibles et un périmètre écrit',
  'Un site conçu pour évoluer après sa mise en ligne',
];

export function FounderSection() {
  return (
    <div className={styles.layout}>
      <figure className={styles.portrait}>
        <div className={`photo ${styles.frame}`}>
          <Image
            src="/images/studio.webp"
            alt="Au studio : une développeuse code un site sur son portable, la maquette affichée sur un second écran et des croquis sur le bureau."
            width={1600}
            height={1062}
            className={styles.image}
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>
        <figcaption className={styles.identity}>
          <span className={styles.name}>{site.founder.name}</span>
          <span className={styles.role}>
            {site.founder.role} · {site.founder.secondaryRole}
          </span>
        </figcaption>
      </figure>

      <div className={styles.content}>
        <p className="eyebrow">Le studio</p>

        <h2 className={`h2 ${styles.title}`}>
          Une structure indépendante, <span className="gradient-text">pilotée par une seule personne.</span>
        </h2>

        <p className={`lead ${styles.lead}`}>
          CodeAndGo est une agence web et IA indépendante fondée par {site.founder.name},
          développeur web full stack. Pas de chaîne d’intermédiaires : la personne qui conçoit
          votre site est celle qui le développe, le met en ligne et vous en explique le
          fonctionnement.
        </p>

        <ul className={styles.commitments}>
          {commitments.map((item) => (
            <li key={item} className={styles.commitment}>
              {item}
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <Link href="/a-propos" className="btn btn--ghost btn--sm">
            En savoir plus
            <ArrowRight />
          </Link>
          <a href={site.contact.phoneHref} className={styles.contactLink}>
            <Phone />
            {site.contact.phone}
          </a>
          <a href={site.contact.emailHref} className={styles.contactLink}>
            <Mail />
            {site.contact.email}
          </a>
        </div>
      </div>
    </div>
  );
}
