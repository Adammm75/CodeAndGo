import { Check } from './Icons';
import { PhoneFrame } from './Mockups';
import styles from './Scenes.module.css';

/*
 * Petites scènes d'illustration, dessinées en HTML et CSS. Elles montrent un
 * usage, pas un client : aucune marque, aucun résultat. Toutes sont décoratives
 * et ne s'animent que lorsqu'elles sont visibles (`data-scene`).
 */

/** Une réservation prise sur téléphone. */
export function BookingScene({ className = '' }: { className?: string }) {
  return (
    <div data-scene className={className} aria-hidden="true">
      <PhoneFrame>
        <div className={`${styles.screen} ${styles.booking}`}>
          <p className={styles.appTitle}>Réserver</p>
          <div className={styles.days}>
            <span>
              Jeu<b>12</b>
            </span>
            <span className={styles.dayOn}>
              Ven<b>13</b>
            </span>
            <span>
              Sam<b>14</b>
            </span>
          </div>
          <span className={styles.slot}>9:00</span>
          <span className={`${styles.slot} ${styles.slotPick}`}>10:30</span>
          <span className={styles.slot}>14:00</span>
          <span className={styles.slot}>16:30</span>
          <span className={styles.tap} />
          <div className={styles.sheet}>
            <span className={styles.sheetIcon}>
              <Check width={20} height={20} />
            </span>
            <b>C’est réservé</b>
            <span>Vendredi 13, 10:30</span>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}

/** Une conversation avec un agent IA. */
export function ChatScene({ className = '' }: { className?: string }) {
  return (
    <div data-scene className={className} aria-hidden="true">
      <PhoneFrame>
        <div className={`${styles.screen} ${styles.chat}`}>
          <div className={styles.chatHead}>
            <span className={styles.avatar}>IA</span>
            <span>
              <b>Votre assistant</b>
              <br />
              En ligne
            </span>
          </div>
          <p className={`${styles.bubble} ${styles.out} ${styles.m1}`}>
            Vous êtes ouverts samedi ?
          </p>
          <p className={`${styles.bubble} ${styles.m2}`}>
            Oui, dès 9 h. Je vous réserve un créneau ?
          </p>
          <p className={`${styles.bubble} ${styles.out} ${styles.m3}`}>Oui, 10 h !</p>
          <p className={`${styles.bubble} ${styles.m4}`}>C’est noté. À samedi !</p>
        </div>
      </PhoneFrame>
    </div>
  );
}

const flow = ['Demande reçue', 'L’IA la trie', 'Ajout au CRM', 'Réponse envoyée'];

/** Une automatisation dont les étapes s'enchaînent. */
export function FlowScene({ className = '' }: { className?: string }) {
  return (
    <div data-scene className={`${styles.flow} ${className}`} aria-hidden="true">
      <span className={styles.rail} />
      {flow.map((label, index) => (
        <span key={label} className={`${styles.node} ${styles[`n${index + 1}`]}`}>
          <i>
            <Check width={16} height={16} />
          </i>
          {label}
        </span>
      ))}
    </div>
  );
}

/** Un site qui remonte dans les résultats de recherche. */
export function SearchScene({ className = '' }: { className?: string }) {
  return (
    <div data-scene className={`${styles.search} ${className}`} aria-hidden="true">
      <p className={styles.query}>
        <span>fleuriste près de moi</span>
      </p>
      <div className={styles.results}>
        <span className={`${styles.result} ${styles.mine}`}>
          <b>Votre site</b>
          <i />
        </span>
        <span className={`${styles.result} ${styles.r1}`}>
          <i />
          <i />
        </span>
        <span className={`${styles.result} ${styles.r2}`}>
          <i />
          <i />
        </span>
      </div>
    </div>
  );
}
