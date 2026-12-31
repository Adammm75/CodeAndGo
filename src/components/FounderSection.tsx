import Image from 'next/image';

import { site } from '@/data/site';

import styles from './FounderSection.module.css';
import { ArrowUpRight, Check, Mail, Phone } from './Icons';
import { Reveal } from './Reveal';
import { SplitTitle } from './SplitTitle';

const points = [
  'Je conçois, je développe et je mets en ligne votre projet.',
  'Je vous explique chaque décision, sans jargon.',
  'Je reste votre contact après la mise en ligne.',
];

/** Fiche du fondateur : nom, métier, engagements et liens directs. */
export function FounderSection() {
  const [firstName, ...rest] = site.founder.name.split(' ');

  return (
    <div className={styles.layout}>
      <Reveal className={`photo ${styles.photo}`}>
        <Image
          src="/images/bureau.webp"
          alt="Un bureau de travail : la maquette d’un site affichée à l’écran, un carnet de croquis et une tasse de café."
          width={785}
          height={1062}
          sizes="(max-width: 900px) 100vw, 45vw"
        />
      </Reveal>

      <div className={styles.card}>
        <Reveal as="p" className={styles.role}>
          {site.founder.role}
          <br />
          {site.founder.secondaryRole}
        </Reveal>
        <SplitTitle className={`h2 ${styles.name}`}>
          {firstName} {rest.join(' ').toUpperCase()}
        </SplitTitle>
        <Reveal as="p" className={styles.bio} delay={100}>
          J’ai fondé {site.name} pour que les indépendants, les commerces et les PME aient un site,
          une app ou une automatisation bien faits, avec une seule personne à qui parler.
        </Reveal>
        <Reveal as="ul" className={styles.points} delay={160}>
          {points.map((point) => (
            <li key={point}>
              <span>
                <Check width={16} height={16} />
              </span>
              {point}
            </li>
          ))}
        </Reveal>
        <Reveal className={styles.links} delay={220}>
          {site.founder.linkedin ? (
            <a
              href={site.founder.linkedin}
              className={`btn ${styles.linkedin}`}
              target="_blank"
              rel="noreferrer noopener"
            >
              Mon profil LinkedIn
              <ArrowUpRight />
            </a>
          ) : null}
          <a href={site.contact.phoneHref} className={styles.contact}>
            <Phone />
            {site.contact.phone}
          </a>
          <a href={site.contact.emailHref} className={styles.contact}>
            <Mail />
            {site.contact.email}
          </a>
        </Reveal>
      </div>
    </div>
  );
}
