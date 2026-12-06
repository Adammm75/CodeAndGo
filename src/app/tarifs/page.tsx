import type { Metadata } from 'next';

import { FaqList } from '@/components/FaqList';
import { FinalCta } from '@/components/FinalCta';
import { JsonLd } from '@/components/JsonLd';
import { PageHeader } from '@/components/PageHeader';
import { PricingCards } from '@/components/PricingCards';
import { SectionIntro } from '@/components/SectionIntro';
import { essentialFaq } from '@/data/faq';
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Tarifs',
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
          { name: 'Tarifs', path: '/tarifs' },
        ])}
      />
      <JsonLd data={faqJsonLd(essentialFaq)} />

      <PageHeader
        eyebrow="Tarifs indicatifs"
        title={
          <>
            Un budget annoncé, <span className="gradient-text">pas découvert en route.</span>
          </>
        }
        lead="Trois formules, paiement possible en plusieurs fois. Devis gratuit et sans engagement."
        breadcrumb={[
          { label: 'Accueil', href: '/' },
          { label: 'Tarifs', href: '/tarifs' },
        ]}
      />

      <section className="section" aria-label="Nos offres">
        <div className="container">
          <PricingCards />
        </div>
      </section>

      <section className="section" aria-labelledby="tarifs-faq">
        <div className="container container--narrow">
          <SectionIntro
            id="tarifs-faq"
            eyebrow="Questions fréquentes"
            title="Avant de demander un devis"
            align="center"
          />
          <FaqList items={essentialFaq} />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
