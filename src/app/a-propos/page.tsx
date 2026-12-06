import type { Metadata } from 'next';

import { FinalCta } from '@/components/FinalCta';
import { FounderSection } from '@/components/FounderSection';
import { JsonLd } from '@/components/JsonLd';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { SectionIntro } from '@/components/SectionIntro';
import { site, values } from '@/data/site';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';

import styles from './a-propos.module.css';

export const metadata: Metadata = pageMetadata({
  title: 'À propos',
  description:
    'CodeAndGo est une agence web et IA indépendante fondée par Adam Mekkiou, développeur web full stack. Un interlocuteur unique, des décisions expliquées.',
  path: '/a-propos',
});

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
        eyebrow="À propos"
        title={
          <>
            Une agence à taille humaine, <span className="gradient-text">volontairement.</span>
          </>
        }
        lead={`Chez ${site.name}, vous parlez directement à la personne qui conçoit et développe votre projet.`}
        breadcrumb={[
          { label: 'Accueil', href: '/' },
          { label: 'À propos', href: '/a-propos' },
        ]}
      />

      <section className="section" aria-label="Le fondateur">
        <div className="container">
          <FounderSection />
        </div>
      </section>

      <section className="section" aria-labelledby="valeurs-titre">
        <div className="container">
          <SectionIntro
            id="valeurs-titre"
            eyebrow="Nos valeurs"
            title={
              <>
                Nos engagements, <span className="gradient-text">noir sur blanc.</span>
              </>
            }
          />

          <ul className={styles.values}>
            {values.slice(0, 6).map((value, index) => (
              <Reveal
                as="li"
                key={value.title}
                delay={Math.min(index, 5) * 70}
                className={styles.value}
              >
                <h3 className={`h4 ${styles.valueTitle}`}>{value.title}</h3>
                <p className={styles.valueText}>{value.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
