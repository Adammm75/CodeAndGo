'use client';

import Link from 'next/link';
import { useState, type ReactNode } from 'react';

import { ArrowRight } from './Icons';
import styles from './ServicePicker.module.css';

export type PickerItem = {
  readonly slug: string;
  readonly title: string;
  readonly promise: string;
  readonly price: string | null;
  readonly quoteType: string;
  readonly scene: ReactNode;
};

/** Les six services : un nom à gauche, ce que l'on branche à droite. */
export function ServicePicker({ items }: { items: readonly PickerItem[] }) {
  const [current, setCurrent] = useState(0);

  return (
    <div className={styles.picker}>
      <div className={styles.names} role="group" aria-label="Choisir un service">
        {items.map((item, index) => (
          <button
            key={item.slug}
            type="button"
            className={styles.name}
            aria-pressed={index === current}
            aria-controls={`service-${item.slug}`}
            onClick={(event) => {
              setCurrent(index);
              // Mobile : les noms défilent, celui qu'on choisit vient se placer à gauche.
              const row = event.currentTarget.parentElement;
              row?.scrollTo({ left: event.currentTarget.offsetLeft - 20, behavior: 'smooth' });
            }}
            onPointerEnter={(event) => event.pointerType === 'mouse' && setCurrent(index)}
          >
            <span>{item.title}</span>
          </button>
        ))}
      </div>

      <div className={styles.panels}>
        {items.map((item, index) => (
          <div
            key={item.slug}
            id={`service-${item.slug}`}
            className={styles.panel}
            hidden={index !== current}
          >
            {item.scene}
            <div className={styles.caption}>
              <p>{item.promise}</p>
              <div className={styles.links}>
                <Link href={`/services/${item.slug}`} className="btn btn--dark btn--sm">
                  Découvrir
                  <ArrowRight />
                </Link>
                <Link href={`/devis?type=${item.quoteType}`} className={styles.quote}>
                  {item.price ? `Dès ${item.price}` : 'Devis gratuit'}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
