import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

import { getProject } from '@/data/projects';
import { getService } from '@/data/services';

import { ArrowRight } from './Icons';
import { Browser, PhoneFrame } from './Mockups';
import styles from './OfferBento.module.css';
import { Reveal } from './Reveal';
import { RollingNumber } from './RollingNumber';
import { BookingScene, ChatScene, FlowScene, SearchScene } from './Scenes';

type Card = { slug: string; tone: string; text: string; visual: ReactNode };

const shop = getProject('baak-cafe');
const school = getProject('b2d-conduite');

const cards: readonly Card[] = [
  {
    slug: 'sites-web',
    tone: `${styles.wide} ${styles.blue}`,
    text: 'On vous trouve, on comprend ce que vous faites, on vous appelle.',
    visual: school ? (
      <Browser host={school.host ?? ''} className={styles.browser}>
        <Image
          src={school.image}
          alt=""
          width={1600}
          height={1000}
          sizes="(min-width: 900px) 620px, 100vw"
        />
      </Browser>
    ) : null,
  },
  {
    slug: 'applications-mobiles',
    tone: `${styles.tall} ${styles.navy}`,
    text: 'Une app iOS et Android, simple et à votre nom.',
    visual: <BookingScene className={styles.phone} />,
  },
  {
    slug: 'agents-ia',
    tone: `${styles.third} ${styles.violet}`,
    text: 'Il répond à vos clients, même le soir et le week-end.',
    visual: <ChatScene className={styles.phone} />,
  },
  {
    slug: 'automatisation-ia',
    tone: `${styles.third} ${styles.navy}`,
    text: 'Vos tâches répétitives se font toutes seules.',
    visual: <FlowScene className={styles.inset} />,
  },
  {
    slug: 'seo-geo',
    tone: `${styles.third} ${styles.light}`,
    text: 'Visible sur Google et dans les réponses des IA.',
    visual: <SearchScene className={styles.inset} />,
  },
  {
    slug: 'e-commerce',
    tone: `${styles.full} ${styles.white}`,
    text: 'Une boutique claire et rassurante, jusqu’au paiement.',
    visual: shop?.mobile ? (
      <div className={styles.duo}>
        <Browser host={shop.host ?? ''} className={styles.browser}>
          <Image
            src={shop.image}
            alt=""
            width={1600}
            height={1000}
            sizes="(min-width: 900px) 620px, 100vw"
          />
        </Browser>
        <PhoneFrame className={styles.duoPhone}>
          <Image src={shop.mobile} alt="" width={560} height={3015} sizes="200px" />
        </PhoneFrame>
      </div>
    ) : null,
  },
];

/** Les six prestations, chacune avec sa petite démonstration. */
export function OfferBento() {
  return (
    <ul className={styles.grid}>
      {cards.map((card, index) => {
        const service = getService(card.slug);
        if (!service) return null;
        return (
          <Reveal as="li" key={card.slug} className={card.tone} delay={(index % 3) * 80}>
            <article className={styles.card}>
              <div className={styles.copy}>
                <h3 className={styles.title}>
                  <Link href={`/services/${service.slug}`} className={styles.link}>
                    {service.title}
                  </Link>
                </h3>
                <p className={styles.text}>{card.text}</p>
                <p className={styles.foot}>
                  <span className={styles.price}>
                    {service.priceFrom ? (
                      <>
                        dès{' '}
                        <strong>
                          <RollingNumber value={service.priceFrom} />
                        </strong>
                      </>
                    ) : (
                      'Sur devis'
                    )}
                  </span>
                  <span className={styles.go} aria-hidden="true">
                    <ArrowRight width={20} height={20} />
                  </span>
                </p>
              </div>
              <div className={styles.visual}>{card.visual}</div>
            </article>
          </Reveal>
        );
      })}
    </ul>
  );
}
