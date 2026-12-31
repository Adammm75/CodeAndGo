import type { Metadata } from 'next';

import { FaqSplit } from '@/components/FaqSplit';
import { FinalCta } from '@/components/FinalCta';
import { Check } from '@/components/Icons';
import { JsonLd } from '@/components/JsonLd';
import { PageHeader } from '@/components/PageHeader';
import { PaymentSplit } from '@/components/PaymentSplit';
import { PhoneBand } from '@/components/PhoneBand';
import { PricingCards } from '@/components/PricingCards';
import { Reveal } from '@/components/Reveal';
import { SectionIntro } from '@/components/SectionIntro';
import { essentialFaq } from '@/data/faq';
import { plans, pricingDisclaimer, pricingTerms } from '@/data/pricing';
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from '@/lib/seo';

import styles from './tarifs.module.css';

const priceFactors = [
  'Le nombre de pages',
  'Les contenus à produire',
  'Les fonctionnalités',
  'Les intégrations nécessaires',
];

/** Formules au prix affiché, pour l'exemple de paiement en trois fois. */
const payable = plans.flatMap((plan) =>
  plan.priceFrom ? [{ name: plan.name, amount: Number.parseInt(plan.priceFrom, 10) }] : [],
);

export const metadata: Metadata = pageMetadata({
  title: 'Formules et tarifs',
  description:
    'Trois offres de création de site internet, à partir de 230 €, paiement possible en plusieurs fois. Périmètre et inclusions détaillés, devis gratuit.',
  path: '/tarifs',
});

export default function TarifsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Accueil', path: '/' },
          { name: 'Formules', path: '/tarifs' },
        ])}
      />
      <JsonLd data={faqJsonLd(essentialFaq)} />

      <PageHeader
        title="Nos formules, prix annoncés."
        lead="Payables en plusieurs fois. Devis gratuit et sans engagement."
        breadcrumb={[
          { label: 'Accueil', href: '/' },
          { label: 'Formules', href: '/tarifs' },
        ]}
        overlap
      />

      <section className={styles.cards} aria-label="Nos formules">
        <div className="container">
          <PricingCards />
        </div>
      </section>

      <section className="section" aria-labelledby="prix-titre">
        <div className="container">
          <SectionIntro id="prix-titre" title="Clair dès le départ." />
          <div className={styles.infos}>
            <Reveal className={styles.dark}>
              <h3 className="h3">Ce qui fait varier le prix</h3>
              <ul className={styles.factors}>
                {priceFactors.map((factor) => (
                  <li key={factor}>{factor}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal className={styles.white} delay={90}>
              <h3 className="h3">Ce qui ne change jamais</h3>
              <ul className={styles.terms}>
                {pricingTerms.map((term) => (
                  <li key={term}>
                    <span>
                      <Check width={18} height={18} />
                    </span>
                    {term}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={180}>
              <PaymentSplit options={payable} />
            </Reveal>
          </div>
          <p className={styles.disclaimer}>{pricingDisclaimer}</p>
        </div>
      </section>

      <PhoneBand />
      <FaqSplit id="tarifs-faq" />
      <FinalCta />
    </>
  );
}
