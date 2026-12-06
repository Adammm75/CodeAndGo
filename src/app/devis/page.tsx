import type { Metadata } from 'next';

import { JsonLd } from '@/components/JsonLd';
import { PageHeader } from '@/components/PageHeader';
import { QuoteForm } from '@/components/QuoteForm';
import { Reveal } from '@/components/Reveal';
import { site } from '@/data/site';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';

import styles from './devis.module.css';

export const metadata: Metadata = pageMetadata({
  title: 'Demander un devis',
  description:
    'Devis gratuit en 30 secondes : choisissez votre projet, laissez vos coordonnées, nous vous répondons sous 24 h ouvrées. Sans engagement.',
  path: '/devis',
});

const steps = [
  'Vous remplissez ce formulaire (30 secondes).',
  'Nous vous rappelons sous 24 h ouvrées.',
  'Vous recevez votre devis gratuit, sans engagement.',
];

type Props = { searchParams: Promise<{ type?: string | string[] }> };

export default async function DevisPage({ searchParams }: Props) {
  const { type } = await searchParams;
  const initialType = typeof type === 'string' ? type : '';

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Accueil', path: '/' },
          { name: 'Devis', path: '/devis' },
        ])}
      />

      <PageHeader
        eyebrow="Demande de devis"
        title={
          <>
            Votre devis gratuit, <span className="gradient-text">en 30 secondes.</span>
          </>
        }
        lead="Trois questions, pas plus. Nous vous répondons sous 24 h ouvrées."
        breadcrumb={[
          { label: 'Accueil', href: '/' },
          { label: 'Devis', href: '/devis' },
        ]}
      />

      <section className="section" aria-label="Formulaire de demande de devis">
        <div className="container">
          <div className={styles.layout}>
            <div className={styles.form}>
              <QuoteForm initialType={initialType} />
            </div>

            <Reveal from="right" delay={120} className={styles.asideWrap}>
              <aside className={styles.aside} aria-label="Comment se passe la suite">
                <h2 className={styles.asideTitle}>Et ensuite ?</h2>
                <ol className={styles.steps}>
                  {steps.map((text, index) => (
                    <li key={text} className={styles.step}>
                      <span className={styles.stepIndex}>{String(index + 1).padStart(2, '0')}</span>
                      <p>{text}</p>
                    </li>
                  ))}
                </ol>

                <div className={styles.direct}>
                  <h3 className={styles.directTitle}>Plus rapide encore</h3>
                  <a href={site.contact.phoneHref} className={styles.directLink}>
                    {site.contact.phone}
                  </a>
                  <a href={site.contact.emailHref} className={styles.directLink}>
                    {site.contact.email.split('@')[0]}@<wbr />
                    {site.contact.email.split('@')[1]}
                  </a>
                  <a
                    href={site.contact.whatsappHref}
                    className={styles.directLink}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    WhatsApp
                  </a>
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
