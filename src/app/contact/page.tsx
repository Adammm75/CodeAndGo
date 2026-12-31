import type { Metadata } from 'next';
import Link from 'next/link';

import { BrandLogo } from '@/components/BrandLogo';
import { ContactForm } from '@/components/ContactForm';
import { ArrowRight, WhatsApp } from '@/components/Icons';
import { JsonLd } from '@/components/JsonLd';
import { LogoMark } from '@/components/LogoMark';
import { PageHeader } from '@/components/PageHeader';
import { QrDevis } from '@/components/QrDevis';
import { Reveal } from '@/components/Reveal';
import { SectionIntro } from '@/components/SectionIntro';
import { SplitTitle } from '@/components/SplitTitle';
import { site } from '@/data/site';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';

import styles from './contact.module.css';

export const metadata: Metadata = pageMetadata({
  title: 'Contact',
  description: `Contactez CodeAndGo : téléphone ${site.contact.phone}, e-mail ${site.contact.email}. Réponse sous ${site.contact.response}.`,
  path: '/contact',
});

const steps = [
  { title: 'Votre message arrive', text: 'Directement chez la personne qui fera votre projet.' },
  { title: 'On vous répond', text: `Sous ${site.contact.response}, par téléphone ou par e-mail.` },
  { title: 'Vous recevez un devis', text: 'Gratuit, écrit et sans engagement.' },
  { title: 'On démarre', text: 'Quand vous le décidez, étape par étape.' },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Accueil', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />

      <PageHeader
        title={
          <>
            Appelez ou écrivez. <span className="gradient-text">On vous répond vite.</span>
          </>
        }
        lead="Une question ou un projet en tête : le premier échange est gratuit."
        breadcrumb={[
          { label: 'Accueil', href: '/' },
          { label: 'Contact', href: '/contact' },
        ]}
        side={
          <div className="on-light">
            <ContactForm />
          </div>
        }
      >
        <div className={styles.quick}>
          <p className={styles.quickLabel}>Le plus rapide</p>
          <a href={site.contact.phoneHref} className={styles.phone}>
            <BrandLogo brand="phone" />
            {site.contact.phone.replace(/ /g, '\u00a0')}
          </a>
          <p className={styles.hours}>
            Du lundi au vendredi, de 9{'\u00a0'}h à 19{'\u00a0'}h
          </p>
          <div className={styles.others}>
            <a
              href={site.contact.whatsappHref}
              className="btn btn--whatsapp"
              target="_blank"
              rel="noreferrer noopener"
            >
              <WhatsApp width={24} height={24} />
              WhatsApp
            </a>
            <a
              href={site.founder.linkedin}
              className="btn btn--ghost"
              target="_blank"
              rel="noreferrer noopener"
            >
              <BrandLogo brand="linkedin" />
              LinkedIn
            </a>
          </div>
          <a href={site.contact.emailHref} className={styles.mail}>
            <BrandLogo brand="mail" />
            {site.contact.email}
          </a>
        </div>
      </PageHeader>

      <section className="section" aria-labelledby="suite-titre">
        <div className="container">
          <SectionIntro id="suite-titre" title={'Et après\u00a0? Quatre étapes simples.'} />
          <ol className={styles.steps}>
            {steps.map((step, index) => (
              <Reveal as="li" key={step.title} className={styles.step} delay={index * 100}>
                <span className={styles.number} aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className="h4">{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--night section--panel" aria-labelledby="zone-titre">
        <div className={`container ${styles.areaInner}`}>
          <div className={styles.areaCopy}>
            <SplitTitle id="zone-titre" className="h2">
              Partout en France.
            </SplitTitle>
            <Reveal as="p" className="lead" delay={120}>
              À distance ou sur site, selon votre projet.
            </Reveal>
            <Reveal delay={180}>
              <Link href="/devis" className="btn btn--primary">
                Demander un devis précis
                <ArrowRight />
              </Link>
            </Reveal>
            <QrDevis />
          </div>
          <div className={styles.radar} data-scene aria-hidden="true">
            <span className={styles.wave} />
            <span className={styles.wave} />
            <span className={styles.wave} />
            <LogoMark className={styles.logo} />
          </div>
        </div>
      </section>
    </>
  );
}
