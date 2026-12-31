'use client';

import { useState } from 'react';

import styles from './PaymentSplit.module.css';
import { RollingNumber } from './RollingNumber';

type Option = { readonly name: string; readonly amount: number };

const moments = ['à la commande', 'à la validation de la maquette', 'à la mise en ligne'];

/** Exemple de paiement en trois fois, calculé sur le prix de départ choisi. */
export function PaymentSplit({ options }: { options: readonly Option[] }) {
  const [selected, setSelected] = useState(0);
  const total = options[selected]?.amount ?? 0;
  const third = Math.round(total / 3);
  const parts = [third, third, total - 2 * third];

  return (
    <div className={styles.card}>
      <h3 className="h3">En trois fois, par exemple</h3>

      <div className={styles.switch} role="group" aria-label="Formule">
        <span
          className={styles.thumb}
          style={{ transform: `translateX(${selected * 100}%)` }}
          aria-hidden="true"
        />
        {options.map((option, index) => (
          <button
            key={option.name}
            type="button"
            aria-pressed={index === selected}
            onClick={() => setSelected(index)}
          >
            {option.name}
          </button>
        ))}
      </div>

      <ul className={styles.parts} aria-live="polite">
        {parts.map((part, index) => (
          <li key={moments[index]}>
            <RollingNumber value={`${part}\u00a0€`} className={styles.amount} />
            <span>{moments[index]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
