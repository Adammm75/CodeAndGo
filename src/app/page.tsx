import Image from 'next/image';
import Link from 'next/link';

import { AiSpotlight } from '@/components/AiSpotlight';
import { FaqList } from '@/components/FaqList';
import { FinalCta } from '@/components/FinalCta';
import { FounderSection } from '@/components/FounderSection';
import { Hero } from '@/components/Hero';
import { ArrowRight } from '@/components/Icons';
import { JsonLd } from '@/components/JsonLd';
import { PricingCards } from '@/components/PricingCards';
import { Reveal } from '@/components/Reveal';
import { ProcessTimeline } from '@/components/ProcessTimeline';
import { ProjectGrid } from '@/components/ProjectGrid';
import { SectionIntro } from '@/components/SectionIntro';
import { ServiceGrid } from '@/components/ServiceGrid';
import { differentiators } from '@/data/differentiators';
import { faq } from '@/data/faq';
import { projects } from '@/data/projects';
import { faqJsonLd } from '@/lib/seo';

import styles from './home.module.css';

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faq)} />

      <Hero />

      <section
        className="section section--paper"
        id="realisations"
        aria-labelledby="realisations-titre"
      >
        <div className="container">
          <SectionIntro
            id="realisations-titre"
            eyebrow="Réalisations"
            title="Des sites en ligne, consultables dès maintenant."
            lead="Auto-école, entreprise de nettoyage, torréfacteur, plateforme éducative, boutique de mode : chaque projet a été conçu pour son métier, et chacun s’ouvre en un clic."
            aside={
              <Link href="/realisations" className="link-arrow">
                Toutes les réalisations
                <ArrowRight />
              </Link>
            }
          />
          <ProjectGrid projects={projects} />
        </div>
      </section>

      <section className="section" id="services" aria-labelledby="services-titre">
        <div className="container">
          <SectionIntro
            id="services-titre"
            eyebrow="Services"
            title={
              <>
                Six expertises, <span className="accent-serif">un seul interlocuteur.</span>
              </>
            }
            lead="Du site vitrine à l’agent IA, chaque prestation répond à une situation précise. Choisissez celle qui ressemble le plus à la vôtre."
            aside={
              <Link href="/services" className="link-arrow">
                Toutes les prestations
                <ArrowRight />
              </Link>
            }
          />
          <ServiceGrid />
        </div>
      </section>

      <AiSpotlight />

      <section className="section section--sand" aria-labelledby="pourquoi-titre">
        <div className={`container ${styles.why}`}>
          <div className={styles.whyCopy}>
            <SectionIntro
              id="pourquoi-titre"
              eyebrow="Pourquoi CodeAndGo"
              title="Un site pensé pour vos clients, pas pour un concours de design."
            />
            <ol className={styles.points}>
              {differentiators.map((item, index) => (
                <Reveal as="li" key={item.index} className={styles.point} delay={index * 60}>
                  <h3 className="h4">{item.title}</h3>
                  <p>{item.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
          <figure className={styles.whyVisual}>
            <div className={`photo ${styles.whyPhoto}`}>
              <Image
                src="/images/mobile.webp"
                alt="Une main tient un téléphone affichant un site, devant la vitrine d’une boutique parisienne."
                width={1280}
                height={1600}
                sizes="(min-width: 900px) 40vw, 100vw"
              />
            </div>
            <figcaption className="photo-caption">
              La plupart de vos visiteurs arrivent sur téléphone : la version mobile est conçue en
              premier.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="methode-titre">
        <div className="container">
          <SectionIntro
            id="methode-titre"
            eyebrow="Méthode"
            title={
              <>
                Six étapes, <span className="accent-serif">sans zone d’ombre.</span>
              </>
            }
            lead="Vous savez en permanence où en est le projet, ce qui vient d’être validé et ce qui vous sera demandé ensuite."
          />
          <ProcessTimeline />
        </div>
      </section>

      <section className="section section--paper" id="tarifs" aria-labelledby="tarifs-titre">
        <div className="container">
          <SectionIntro
            id="tarifs-titre"
            eyebrow="Tarifs"
            title="Des repères clairs, avant même le devis."
            lead="Trois points de départ selon l’ampleur du projet. Le montant définitif est établi après un échange."
            aside={
              <Link href="/tarifs" className="link-arrow">
                Détail des offres
                <ArrowRight />
              </Link>
            }
          />
          <PricingCards />
        </div>
      </section>

      <section className="section" aria-label="Le fondateur">
        <div className="container">
          <FounderSection />
        </div>
      </section>

      <section className="section section--sand" id="faq" aria-labelledby="faq-titre">
        <div className="container container--narrow">
          <SectionIntro id="faq-titre" eyebrow="Questions fréquentes" title="Ce qu’on nous demande le plus souvent" />
          <FaqList />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
