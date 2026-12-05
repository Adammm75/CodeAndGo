import Image from 'next/image';
import type { CSSProperties } from 'react';
import Link from 'next/link';

import { plans } from '@/data/pricing';
import { projects } from '@/data/projects';
import { services } from '@/data/services';
import { site } from '@/data/site';

import { ArrowRight } from './Icons';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={`section--dark ${styles.hero}`} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className="badge-dot enter">{site.availability}</p>

          <h1
            id="hero-title"
            className={`display enter ${styles.title}`}
            style={{ '--enter-delay': '80ms' } as CSSProperties}
          >
            Des sites, des apps et des IA qui <span className="accent-serif">travaillent</span>{' '}
            pour vous.
          </h1>

          <p
            className={`lead enter ${styles.intro}`}
            style={{ '--enter-delay': '160ms' } as CSSProperties}
          >
            CodeAndGo crée des sites internet et des applications mobiles, automatise vos tâches
            répétitives avec l’IA et vous rend visible sur Google comme dans les réponses de
            ChatGPT. Pour les indépendants, les commerces et les PME.
          </p>

          <ul
            className={`enter ${styles.offers}`}
            style={{ '--enter-delay': '200ms' } as CSSProperties}
            aria-label="Nos expertises"
          >
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className={styles.offer}>
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>

          <div
            className={`enter ${styles.actions}`}
            style={{ '--enter-delay': '240ms' } as CSSProperties}
          >
            <Link href="/devis" className="btn btn--primary">
              Parler de mon projet
              <ArrowRight />
            </Link>
            <Link href="/realisations" className="btn btn--ghost">
              Voir les réalisations
            </Link>
          </div>

          <dl
            className={`enter ${styles.facts}`}
            style={{ '--enter-delay': '320ms' } as CSSProperties}
          >
            <div>
              <dt>Projets en ligne</dt>
              <dd>{projects.length}</dd>
            </div>
            <div>
              <dt>Expertises</dt>
              <dd>{services.length}</dd>
            </div>
            <div>
              <dt>À partir de</dt>
              <dd>{plans[0]?.priceFrom}</dd>
            </div>
          </dl>
        </div>

        <figure
          className={`enter ${styles.visual}`}
          style={{ '--enter-delay': '200ms' } as CSSProperties}
        >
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
