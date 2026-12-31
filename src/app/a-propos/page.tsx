import type { Metadata } from 'next';
import Image from 'next/image';

import { FinalCta } from '@/components/FinalCta';
import { FounderSection } from '@/components/FounderSection';
import { Check, Cross } from '@/components/Icons';
import { JsonLd } from '@/components/JsonLd';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { RollingNumber } from '@/components/RollingNumber';
import { SectionIntro } from '@/components/SectionIntro';
import { SplitTitle } from '@/components/SplitTitle';
import { projects } from '@/data/projects';
import { services } from '@/data/services';
import { site, values } from '@/data/site';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';

import styles from './a-propos.module.css';

export const metadata: Metadata = pageMetadata({
  title: 'À propos',
  description:
    'CodeAndGo est une agence web et IA indépendante fondée par Adam Mekkiou, développeur web full stack. Un interlocuteur unique, des décisions expliquées.',
  path: '/a-propos',
});

/** Uniquement des chiffres vérifiables sur le site. */
const stats = [
  { label: 'Projets en ligne', value: String(projects.length) },
  { label: 'Expertises', value: String(services.length) },
  { label: 'Interlocuteur', value: '1' },
  { label: 'Pour être rappelé (jours ouvrés)', value: '24\u00a0h' },
];

const without = [
  'Un gabarit déjà vu ailleurs',
  'Des intermédiaires à chaque étape',
  'Un coût qui apparaît en route',
];
const withUs = [
  'Un site qui part d’une page blanche',
  'La personne qui conçoit est celle qui développe',
  'Un périmètre écrit, un budget annoncé',
];

export default function AProposPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Accueil', path: '/' },
          { name: 'À propos', path: '/a-propos' },
        ])}
      />

      <PageHeader
        title="Une agence, une seule personne."
        lead="Vous parlez directement à la personne qui conçoit et développe votre projet."
        breadcrumb={[
          { label: 'Accueil', href: '/' },
          { label: 'À propos', href: '/a-propos' },
        ]}
        side={
          <div className={styles.badge} data-scene>
            <span className={styles.orbit} aria-hidden="true" />
            <Image
              src="/brand/icon-512.png"
              alt="Logo de CodeAndGo"
              width={512}
              height={512}
              priority
              sizes="(min-width: 1000px) 400px, 70vw"
            />
          </div>
        }
      />

      <section className={styles.stats} aria-label="CodeAndGo en chiffres">
        <dl className={`container ${styles.statsGrid}`}>
          {stats.map((stat) => (
            <div key={stat.label} className={styles.stat}>
              <dt>{stat.label}</dt>
              <dd>
                <RollingNumber value={stat.value} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section" aria-label="Le fondateur">
        <div className="container">
          <FounderSection />
        </div>
      </section>

      <section className={styles.name} aria-label="Notre nom">
        <div className="container">
          <SplitTitle as="p" className={styles.statement}>
            <span className={styles.code}>Code</span>, parce que tout est développé pour vous.{' '}
            <span className={styles.go}>Go</span>, parce que le but, c’est d’être en ligne.
          </SplitTitle>
        </div>
      </section>

      <section className="section" aria-labelledby="difference-titre">
        <div className="container">
          <SectionIntro id="difference-titre" title="Ce que ça change pour vous." />
          <div className={styles.compare}>
            <Reveal className={styles.before}>
              <h3 className="h3">Ce qu’on évite</h3>
              <ul>
                {without.map((item) => (
                  <li key={item}>
                    <Cross width={20} height={20} />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal className={styles.after} delay={120}>
              <h3 className="h3">Chez {site.name}</h3>
              <ul>
                {withUs.map((item) => (
                  <li key={item}>
                    <Check width={20} height={20} />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="valeurs-titre">
        <div className="container">
          <SectionIntro id="valeurs-titre" title="Nos engagements, noir sur blanc." />
          <ol className={styles.values}>
            {values.slice(0, 6).map((value, index) => (
              <Reveal as="li" key={value.title} delay={(index % 2) * 90} className={styles.value}>
                <span className={styles.index} aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <h3 className="h3">{value.title}</h3>
                  <p>{value.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
