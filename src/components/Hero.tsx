import Image from 'next/image';
import Link from 'next/link';

import { plans } from '@/data/pricing';
import { projects } from '@/data/projects';
import { site } from '@/data/site';

import { ArrowRight } from './Icons';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className="badge-dot">{site.availability}</p>

          <h1 id="hero-title" className={`display ${styles.title}`}>
            Des sites internet qui donnent envie de vous contacter.
          </h1>

          <p className={`lead ${styles.intro}`}>
            CodeAndGo conçoit et développe des sites sur mesure pour les indépendants, les
            commerces et les PME : clairs, rapides, et pensés pour transformer une visite en
            demande de devis.
          </p>

          <div className={styles.actions}>
            <Link href="/devis" className="btn btn--primary">
              Parler de mon projet
              <ArrowRight />
            </Link>
            <Link href="/realisations" className="btn btn--ghost">
              Voir les réalisations
            </Link>
          </div>

          <dl className={styles.facts}>
            <div>
              <dt>Sites en ligne</dt>
              <dd>{projects.length}</dd>
            </div>
            <div>
              <dt>Interlocuteur</dt>
              <dd>Un seul</dd>
            </div>
            <div>
              <dt>À partir de</dt>
              <dd>{plans[0]?.priceFrom}</dd>
            </div>
          </dl>
        </div>

        <figure className={styles.visual}>
          <div className={`photo ${styles.photo}`}>
            <Image
              src="/images/atelier-bureau.webp"
              alt="Bureau de travail baigné de lumière : un ordinateur ouvert sur une maquette de site et un carnet de croquis."
              width={1280}
              height={1600}
              priority
              sizes="(max-width: 900px) 100vw, 480px"
            />
          </div>
          <figcaption className="photo-caption">
            Chaque site part d’un carnet de croquis, pas d’un modèle acheté.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
