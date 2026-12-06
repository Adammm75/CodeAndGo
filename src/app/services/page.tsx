import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { FinalCta } from '@/components/FinalCta';
import { ArrowRight } from '@/components/Icons';
import { JsonLd } from '@/components/JsonLd';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { serviceFamilies, services } from '@/data/services';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';

import styles from './services.module.css';

export const metadata: Metadata = pageMetadata({
  title: 'Services — sites web, applications mobiles, automatisation IA, SEO & GEO',
  description:
    'Création de sites vitrines, boutiques en ligne et applications mobiles, automatisations IA avec n8n, Make ou Power Automate, agents IA, référencement SEO & GEO.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Accueil', path: '/' },
          { name: 'Services', path: '/services' },
        ])}
      />

      <PageHeader
        eyebrow="Nos prestations"
        title={
          <>
            Ce que nous <span className="gradient-text">construisons pour vous.</span>
          </>
        }
        lead="Six expertises, un seul interlocuteur. Choisissez la vôtre, on s’occupe du reste."
        breadcrumb={[
          { label: 'Accueil', href: '/' },
          { label: 'Services', href: '/services' },
        ]}
      />

      <section className="section" aria-label="Liste des prestations">
        <div className={`container ${styles.families}`}>
          {serviceFamilies.map((family) => (
            <section
              key={family.id}
              className={styles.family}
              aria-labelledby={`famille-${family.id}`}
            >
              <Reveal className={styles.familyHead}>
                <p className="eyebrow">{family.label}</p>
                <h2 id={`famille-${family.id}`} className="h2">
                  {family.title}
                </h2>
                <p className={`lead ${styles.familyText}`}>{family.text}</p>
              </Reveal>

              <ul className={styles.list}>
                {services
                  .filter((service) => service.family === family.id)
                  .map((service, index) => (
                    <Reveal as="li" key={service.slug} delay={index * 80} className={styles.item}>
                      <article className={styles.card}>
                        <div className={`photo ${styles.photo}`}>
                          <Image
                            src={service.image.src}
                            alt={service.image.alt}
                            width={1600}
                            height={1062}
                            sizes="(min-width: 1000px) 380px, (min-width: 700px) 50vw, 100vw"
                          />
                        </div>

                        <div className={styles.cardHead}>
                          <span className={styles.index}>{service.index}</span>
                          <h3 className={`h3 ${styles.title}`}>
                            <Link href={`/services/${service.slug}`} className={styles.link}>
                              {service.title}
                              <ArrowRight className={styles.arrow} />
                            </Link>
                          </h3>
                        </div>

                        <p className={styles.promise}>{service.promise}</p>

                        <Link href={`/devis?type=${service.quoteType}`} className={styles.quote}>
                          {service.priceFrom ? `Dès ${service.priceFrom} · ` : ''}
                          Demander un devis
                        </Link>
                      </article>
                    </Reveal>
                  ))}
              </ul>
            </section>
          ))}
        </div>
      </section>

      <FinalCta />
    </>
  );
}
