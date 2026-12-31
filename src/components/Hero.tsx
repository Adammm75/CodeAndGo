import type { CSSProperties } from 'react';
import Link from 'next/link';

import { plans } from '@/data/pricing';
import { projects } from '@/data/projects';
import { site } from '@/data/site';

import { Bands } from './Bands';
import styles from './Hero.module.css';
import { HeroStage, type StageItem } from './HeroStage';
import { ArrowRight } from './Icons';
import { RollingNumber } from './RollingNumber';
import { SplitTitle } from './SplitTitle';

const stage: StageItem[] = projects.flatMap((project) =>
  project.mobile && project.kind
    ? [
        {
          slug: project.slug,
          title: project.title,
          kind: project.kind,
          host: project.host ?? project.title,
          desktop: project.image,
          mobile: project.mobile,
        },
      ]
    : [],
);

const delay = (ms: number) => ({ '--enter-delay': `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`section--brand ${styles.backdrop}`} aria-hidden="true">
        <Bands />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <SplitTitle as="h1" now id="hero-title" className={`display ${styles.title}`}>
            Votre site, votre app, votre IA.
          </SplitTitle>

          <p className={`enter ${styles.intro}`} style={delay(260)}>
            Clés en main, pour les indépendants, les commerces et les PME.
          </p>

          <div className={`enter ${styles.actions}`} style={delay(340)}>
            <Link href="/devis" className={`btn ${styles.cta}`}>
              Devis gratuit en 30 s
              <ArrowRight />
            </Link>
            <a href={site.contact.phoneHref} className={styles.call}>
              ou appelez le {site.contact.phone.replace(/ /g, '\u00a0')}
            </a>
          </div>

          <p className={`enter ${styles.price}`} style={delay(420)}>
            Sites dès{' '}
            <strong>
              <RollingNumber value={(plans[0]?.priceFrom ?? '230 €').replace(' ', '\u00a0')} />
            </strong>
            , payables en plusieurs fois
          </p>
        </div>

        <div className={`enter ${styles.visual}`} style={delay(200)}>
          <HeroStage items={stage} />
        </div>
      </div>
    </section>
  );
}
