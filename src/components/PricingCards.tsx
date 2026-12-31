import Link from 'next/link';

import { plans } from '@/data/pricing';

import { ArrowRight, Check } from './Icons';
import styles from './PricingCards.module.css';
import { Reveal } from './Reveal';
import { RollingNumber } from './RollingNumber';

/** Les trois formules, posées à cheval sur l'aplat bleu de l'en-tête. */
export function PricingCards() {
  return (
    <div className={styles.grid}>
      {plans.map((plan, index) => (
        <Reveal key={plan.slug} delay={index * 110} className={styles.slot}>
          <article className={`${styles.card} ${plan.recommended ? styles.recommended : ''}`}>
            {plan.recommended ? <p className={styles.flag}>Le plus demandé</p> : null}
            <h2 className={styles.name}>{plan.name}</h2>
            <p className={styles.price}>
              <span className={styles.from}>{plan.priceFrom ? 'À partir de' : 'Budget'}</span>
              <span className={styles.value}>
                {plan.priceFrom ? <RollingNumber value={plan.priceFrom} /> : 'Sur devis'}
              </span>
              <span className={styles.note}>{plan.priceNote}</span>
            </p>

            <p className={styles.summary}>{plan.summary}</p>

            <Link
              href={plan.priceFrom ? '/devis?type=site-vitrine' : '/devis'}
              className={`btn btn--block ${plan.recommended ? styles.ctaLight : 'btn--dark'}`}
            >
              Devis gratuit
              <ArrowRight />
            </Link>

            <p className={styles.audience}>
              {plan.audience}
              {plan.delay ? ` Délai : ${plan.delay.toLowerCase()}.` : null}
            </p>
            <ul className={styles.includes}>
              {plan.includes.map((item) => (
                <li key={item}>
                  <span className={styles.check}>
                    <Check width={14} height={14} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
