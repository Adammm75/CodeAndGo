import Link from 'next/link';

import { FaqSplit } from '@/components/FaqSplit';
import { Hero } from '@/components/Hero';
import { ArrowRight } from '@/components/Icons';
import { JsonLd } from '@/components/JsonLd';
import { OfferBento } from '@/components/OfferBento';
import { PhoneBand } from '@/components/PhoneBand';
import { ProjectStack } from '@/components/ProjectStack';
import { Reveal } from '@/components/Reveal';
import { RollingNumber } from '@/components/RollingNumber';
import { SectionIntro } from '@/components/SectionIntro';
import { SplitTitle } from '@/components/SplitTitle';
import { essentialFaq } from '@/data/faq';
import { plans } from '@/data/pricing';
import { projects } from '@/data/projects';
import { faqJsonLd } from '@/lib/seo';

import styles from './home.module.css';

const steps = [
  { title: 'Vous demandez un devis', text: '30 secondes, trois questions.' },
  { title: 'On en parle', text: 'Un appel de 20 minutes sous 24\u00a0h ouvrées.' },
  { title: 'On réalise', text: 'Vous validez chaque étape, on met en ligne.' },
];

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

      <section className="section section--sand" id="services" aria-labelledby="services-titre">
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
          <OfferBento />
        </div>
      </section>

      <section className={`section section--dark ${styles.method}`} aria-labelledby="etapes-titre">
        <div className="container">
          <SplitTitle id="etapes-titre" className="h2">
            Trois étapes, zéro prise de tête.
          </SplitTitle>
          <ol className={styles.steps}>
            {steps.map((step, index) => (
              <Reveal as="li" key={step.title} className={styles.step} delay={index * 140}>
                <span className={styles.numeral} aria-hidden="true">
                  <span>{index + 1}</span>
                </span>
                <h3 className="h3">{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </ol>
          <Link href="/devis" className="btn btn--dark">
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

      <PhoneBand />
      <FaqSplit id="faq-titre" />
    </>
  );
}
