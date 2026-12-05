import { processSteps } from '@/data/process';

import styles from './ProcessTimeline.module.css';
import { Reveal } from './Reveal';

/** Les six étapes d'un projet, en liste numérotée. */
export function ProcessTimeline() {
  return (
    <ol className={styles.steps}>
      {processSteps.map((step, index) => (
        <Reveal as="li" key={step.index} className={styles.step} delay={index * 60}>
          <span className={styles.index}>{step.index}</span>
          <div className={styles.content}>
            <h3 className={`h4 ${styles.title}`}>{step.title}</h3>
            <p className={styles.text}>{step.text}</p>
          </div>
          <span className={styles.output}>{step.output}</span>
        </Reveal>
      ))}
    </ol>
  );
}
