import { site } from '@/data/site';

import { BrandLogo } from './BrandLogo';
import { CodeBlock } from './CodeBlock';
import styles from './FounderSection.module.css';
import { ArrowUpRight, Check } from './Icons';
import { LogoMark } from './LogoMark';
import { Reveal } from './Reveal';
import { SplitTitle } from './SplitTitle';

const points = [
  'Je conçois, je développe et je mets en ligne votre projet.',
  'Je vous explique chaque décision, sans jargon.',
  'Je reste votre contact après la mise en ligne.',
];

const profile = `const adam = {
  metier: 'développeur full stack',
  aussi: 'Product Owner IA',
  construit: [
    'sites',
    'applications',
    'automatisations',
  ],
  intermediaires: 0,
};

adam.appeler('${site.contact.phone}');`;

/** Fiche du fondateur : nom, métier, engagements et liens directs. */
export function FounderSection() {
  const [firstName, ...rest] = site.founder.name.split(' ');

  return (
    <div className={styles.layout}>
      <div className={`reveal on-dark ${styles.file}`} aria-hidden="true">
        <p className={styles.fileName}>adam.ts</p>
        <CodeBlock code={profile} />
        <LogoMark className={styles.mark} />
      </div>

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
              <BrandLogo brand="linkedin" />
              Mon profil LinkedIn
              <ArrowUpRight />
            </a>
          ) : null}
          <a href={site.contact.phoneHref} className={styles.contact}>
            <BrandLogo brand="phone" />
            {site.contact.phone}
          </a>
          <a href={site.contact.emailHref} className={styles.contact}>
            <BrandLogo brand="mail" />
            {site.contact.email}
          </a>
        </Reveal>
      </div>
    </div>
  );
}
