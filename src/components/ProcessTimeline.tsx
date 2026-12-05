import { processSteps } from '@/data/process';

import styles from './ProcessTimeline.module.css';

/** Les six étapes d'un projet, en liste numérotée. */
export function ProcessTimeline() {
  return (
    <ol className={styles.steps}>
      {processSteps.map((step) => (
        <li key={step.index} className={styles.step}>
          <span className={styles.index}>{step.index}</span>
          <div className={styles.content}>
            <h3 className={`h4 ${styles.title}`}>{step.title}</h3>
            <p className={styles.text}>{step.text}</p>
          </div>
          <span className={styles.output}>{step.output}</span>
        </li>
      ))}
    </ol>
  );
}
