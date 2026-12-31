import Link from 'next/link';

import { essentialFaq } from '@/data/faq';

import { FaqList } from './FaqList';
import styles from './FaqSplit.module.css';
import { ArrowRight } from './Icons';
import { SplitTitle } from './SplitTitle';

/** Titre fixe à gauche, accordéon à droite. */
export function FaqSplit({ id }: { id: string }) {
  return (
    <section className={`section ${styles.section}`} id="faq" aria-labelledby={id}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.head}>
          <SplitTitle id={id} className="h2">
            Vos questions, nos réponses.
          </SplitTitle>
          <Link href="/contact" className="link-arrow">
            Une autre question{'\u00a0'}?
            <ArrowRight />
          </Link>
        </div>
        <FaqList items={essentialFaq} />
      </div>
    </section>
  );
}
