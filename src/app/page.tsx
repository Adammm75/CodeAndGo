import Link from 'next/link';

import { FaqSplit } from '@/components/FaqSplit';
import { FinalCta } from '@/components/FinalCta';
import { Hero } from '@/components/Hero';
import { ArrowRight } from '@/components/Icons';
import { JsonLd } from '@/components/JsonLd';
import { ProjectStack } from '@/components/ProjectStack';
import { Reveal } from '@/components/Reveal';
import { RollingNumber } from '@/components/RollingNumber';
import { SectionIntro } from '@/components/SectionIntro';
import { ServicePicker } from '@/components/ServicePicker';
import { ServiceScene } from '@/components/ServiceScene';
import { SplitTitle } from '@/components/SplitTitle';
import { Steps } from '@/components/Steps';
import { essentialFaq } from '@/data/faq';
import { plans } from '@/data/pricing';
import { projects } from '@/data/projects';
import { services } from '@/data/services';
import { faqJsonLd } from '@/lib/seo';

import styles from './home.module.css';

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(essentialFaq)} />

      <Hero />

      <section className="section" id="realisations" aria-labelledby="realisations-titre">
        <div className="container">
          <SectionIntro
            id="realisations-titre"
            title="Ils sont déjà en ligne."
            aside={
              <Link href="/realisations" className="link-arrow">
                Voir les {projects.length} projets
                <ArrowRight />
              </Link>
            }
          />
          <ProjectStack />
        </div>
      </section>

      <section
        className={`section ${styles.services}`}
        id="services"
        aria-labelledby="services-titre"
      >
        <div className="container">
          <SectionIntro
            id="services-titre"
            title={<>Que voulez-vous lancer{'\u00a0'}?</>}
            aside={
              <Link href="/services" className="link-arrow">
                Tous les services
                <ArrowRight />
              </Link>
            }
          />
          <ServicePicker
            items={services.map((service) => ({
              slug: service.slug,
              title: service.title,
              promise: service.promise,
              price: service.priceFrom,
              quoteType: service.quoteType,
              scene: <ServiceScene slug={service.slug} />,
            }))}
          />
        </div>
      </section>

      <section className="section section--panel section--soft" aria-labelledby="etapes-titre">
        <div className="container">
          <SplitTitle id="etapes-titre" className="h2">
            Trois étapes, zéro prise de tête.
          </SplitTitle>
          <Steps />
          <Link href="/devis" className="btn btn--primary">
            Commencer maintenant
            <ArrowRight />
          </Link>
        </div>
      </section>

      <section className="section" id="tarifs" aria-labelledby="tarifs-titre">
        <div className="container">
          <SectionIntro
            id="tarifs-titre"
            title="Des prix clairs."
            lead="Payables en plusieurs fois. Devis gratuit et sans engagement."
            aside={
              <Link href="/tarifs" className="link-arrow">
                Détail des formules
                <ArrowRight />
              </Link>
            }
          />
          <ul className={styles.plans}>
            {plans.map((plan, index) => (
              <Reveal as="li" key={plan.slug} delay={index * 80} className={styles.plan}>
                <h3 className={styles.planName}>
                  <Link href="/tarifs" className={styles.planLink}>
                    {plan.name}
                  </Link>
                  {plan.recommended ? (
                    <span className={styles.planBadge}>Le plus demandé</span>
                  ) : null}
                </h3>
                <p className={styles.planText}>{plan.short}</p>
                <p className={styles.planPrice}>
                  {plan.priceFrom ? (
                    <>
                      <span>dès </span>
                      <RollingNumber value={plan.priceFrom} />
                    </>
                  ) : (
                    'Sur devis'
                  )}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <FaqSplit id="faq-titre" />
      <FinalCta />
    </>
  );
}
