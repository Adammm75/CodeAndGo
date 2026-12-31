import { site } from '@/data/site';

import { Reveal } from './Reveal';
import styles from './Steps.module.css';

const steps = [
  {
    title: 'Vous demandez un devis',
    text: '30 secondes, trois questions.',
    path: 'M62 14L16 60L62 106',
  },
  {
    title: 'On en parle',
    text: `Un appel de 20 minutes, sous ${site.contact.response}.`,
    path: 'M50 8L28 112',
  },
  {
    title: 'On réalise',
    text: 'Vous validez chaque étape, on met en ligne.',
    path: 'M16 14L62 60L16 106',
  },
];

/** Trois étapes, trois signes : ensemble, ils tracent le `</>` du logo. */
export function Steps() {
  return (
    <ol className={styles.steps}>
      {steps.map((step, index) => (
        <Reveal as="li" key={step.title} className={styles.step} delay={index * 220}>
          <svg viewBox="0 0 78 120" className={styles.sign} fill="none" aria-hidden="true">
            <path d={step.path} pathLength={1} />
          </svg>
          <div>
            <h3 className="h3">
              <span className={styles.index}>{index + 1}.</span> {step.title}
            </h3>
            <p>{step.text}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
