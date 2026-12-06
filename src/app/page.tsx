import Link from 'next/link';

import { FaqList } from '@/components/FaqList';
import { FinalCta } from '@/components/FinalCta';
import { Hero } from '@/components/Hero';
import { ArrowRight } from '@/components/Icons';
import { JsonLd } from '@/components/JsonLd';
import { ProjectGrid } from '@/components/ProjectGrid';
import { Reveal } from '@/components/Reveal';
import { SectionIntro } from '@/components/SectionIntro';
import { ServiceGrid } from '@/components/ServiceGrid';
import { essentialFaq } from '@/data/faq';
import { plans } from '@/data/pricing';
import { projects } from '@/data/projects';
import { faqJsonLd } from '@/lib/seo';

import styles from './home.module.css';

const steps = [
  { title: 'Vous demandez un devis', text: '30 secondes, trois questions.' },
  { title: 'On en parle', text: 'Un appel de 20 minutes sous 24 h ouvrées.' },
  { title: 'On réalise', text: 'Vous validez chaque étape, on met en ligne.' },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(essentialFaq)} />

      <Hero />

      <section className="section" id="services" aria-labelledby="services-titre">
        <div className="container">
          <SectionIntro
            id="services-titre"
            eyebrow="Services"
            title={
              <>
                Que voulez-vous <span className="accent-serif">lancer ?</span>
              </>
            }
            lead="Choisissez votre besoin : chaque page vous dit en deux minutes ce que vous obtenez."
          />
          <ServiceGrid />
        </div>
      </section>

      <section
        className="section section--paper"
        id="realisations"
        aria-labelledby="realisations-titre"
      >
        <div className="container">
          <SectionIntro
            id="realisations-titre"
            eyebrow="Réalisations"
            title="Ils nous ont fait confiance."
            aside={
              <Link href="/realisations" className="link-arrow">
                Voir les {projects.length} projets
                <ArrowRight />
              </Link>
            }
          />
          <ProjectGrid projects={projects.slice(0, 2)} featureFirst={false} />
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="etapes-titre">
        <div className="container">
          <SectionIntro
            id="etapes-titre"
            eyebrow="Comment ça marche"
            title={
              <>
                Trois étapes, <span className="accent-serif">zéro prise de tête.</span>
              </>
            }
          />
          <ol className={styles.steps}>
            {steps.map((step, index) => (
              <Reveal as="li" key={step.title} className={styles.step} delay={index * 80}>
                <span className={styles.stepNumber}>{index + 1}</span>
                <h3 className="h4">{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </ol>
          <div className={styles.center}>
            <Link href="/devis" className="btn btn--primary">
              Commencer maintenant
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--paper" id="tarifs" aria-labelledby="tarifs-titre">
        <div className="container">
          <SectionIntro
            id="tarifs-titre"
            eyebrow="Tarifs"
            title="Des prix clairs, dès 230 €."
            lead="Paiement possible en plusieurs fois. Devis gratuit et sans engagement."
            aside={
              <Link href="/tarifs" className="link-arrow">
                Détail des offres
                <ArrowRight />
              </Link>
            }
          />
          <ul className={styles.plans}>
            {plans.map((plan, index) => (
              <Reveal
                as="li"
                key={plan.slug}
                delay={index * 80}
                className={`${styles.plan} ${plan.recommended ? styles.planHighlight : ''}`}
              >
                {plan.recommended ? <span className={styles.planBadge}>Le plus choisi</span> : null}
                <h3 className="h4">{plan.name}</h3>
                <p className={styles.planPrice}>
                  {plan.priceFrom ? (
                    <>
                      <span className={styles.planFrom}>dès</span> {plan.priceFrom}
                    </>
                  ) : (
                    'Sur devis'
                  )}
                </p>
                <p className={styles.planText}>{plan.short}</p>
                <Link
                  href={plan.priceFrom ? '/devis?type=site-vitrine' : '/devis'}
                  className={styles.planLink}
                >
                  Demander un devis
                  <ArrowRight width={14} height={14} />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="faq" aria-labelledby="faq-titre">
        <div className="container container--narrow">
          <SectionIntro
            id="faq-titre"
            eyebrow="Questions fréquentes"
            title="Vos questions, nos réponses."
          />
          <FaqList items={essentialFaq} />
          <p className={styles.faqMore}>
            Une autre question ?{' '}
            <Link href="/contact" className="link-arrow">
              Écrivez-nous
              <ArrowRight width={14} height={14} />
            </Link>
          </p>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
