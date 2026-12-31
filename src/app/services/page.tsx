import type { Metadata } from 'next';
import Link from 'next/link';
import { Fragment } from 'react';

import { FinalCta } from '@/components/FinalCta';
import { ArrowRight } from '@/components/Icons';
import { JsonLd } from '@/components/JsonLd';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { ServiceScene } from '@/components/ServiceScene';
import { ToolLogo, type Tool } from '@/components/ToolLogo';
import { services } from '@/data/services';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';

import styles from './services.module.css';

export const metadata: Metadata = pageMetadata({
  title: 'Services — sites web, applications mobiles, automatisation IA, SEO & GEO',
  description:
    'Création de sites vitrines, boutiques en ligne et applications mobiles, automatisations IA avec n8n, Make ou Power Automate, agents IA, référencement SEO & GEO.',
  path: '/services',
});

/** Outils que nous savons brancher, dans le bandeau défilant. */
const tools: readonly Tool[] = [
  'n8n',
  'make',
  'powerautomate',
  'zapier',
  'whatsapp',
  'stripe',
  'shopify',
  'agenda',
  'gmail',
  'hubspot',
  'notion',
  'airtable',
  'chatgpt',
  'claude',
  'mistral',
];

/** Fil entre deux services : il part d'une illustration et rejoint la suivante. */
function Wire({ flip }: { flip: boolean }) {
  return (
    <svg
      viewBox="0 0 1280 200"
      className={`reveal ${styles.link} ${flip ? styles.flip : ''}`}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M905 0C905 130 375 70 375 200" pathLength={1} />
    </svg>
  );
}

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
        title={
          <>
            On construit. <span className="gradient-text">On connecte.</span>
          </>
        }
        lead="Six services, reliés aux outils que vous utilisez déjà."
        breadcrumb={[
          { label: 'Accueil', href: '/' },
          { label: 'Services', href: '/services' },
        ]}
      >
        <ul className={styles.jump} aria-label="Aller à un service">
          {services.map((service) => (
            <li key={service.slug}>
              <a href={`#${service.slug}`}>{service.title}</a>
            </li>
          ))}
        </ul>
      </PageHeader>

      <div className={`on-dark ${styles.strip}`} data-scene>
        <p className="sr-only">
          Outils que nous connectons : n8n, Make, Power Automate, Zapier, WhatsApp, Stripe, Shopify,
          Google Agenda, Gmail, HubSpot, Notion, Airtable, ChatGPT, Claude et Mistral.
        </p>
        <div className={styles.track} aria-hidden="true">
          {[0, 1].map((copy) => (
            <div key={copy} className={styles.run}>
              {tools.map((tool) => (
                <ToolLogo key={tool} tool={tool} />
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="section" aria-label="Nos services">
        <div className="container">
          {services.map((service, index) => (
            <Fragment key={service.slug}>
              <article id={service.slug} className={styles.row}>
                <Reveal className={styles.scene}>
                  <ServiceScene slug={service.slug} />
                </Reveal>
                <Reveal className={styles.copy} delay={90}>
                  <h2 className={`h2 ${styles.title}`}>
                    <Link href={`/services/${service.slug}`}>{service.title}</Link>
                  </h2>
                  <p className={styles.promise}>{service.promise}</p>
                  <div className={styles.actions}>
                    <Link
                      href={`/devis?type=${service.quoteType}`}
                      className="btn btn--primary"
                      aria-label={`Devis gratuit : ${service.title}`}
                    >
                      Devis gratuit
                      <ArrowRight />
                    </Link>
                    <Link
                      href={`/services/${service.slug}`}
                      className="link-arrow"
                      aria-label={`En savoir plus : ${service.title}`}
                    >
                      {service.priceFrom
                        ? `Dès ${service.priceFrom}, voir le détail`
                        : 'Voir le détail'}
                    </Link>
                  </div>
                </Reveal>
              </article>
              {index < services.length - 1 ? <Wire flip={index % 2 === 0} /> : null}
            </Fragment>
          ))}
        </div>
      </section>

      <FinalCta />
    </>
  );
}
