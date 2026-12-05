import Image from 'next/image';
import Link from 'next/link';

import { serviceFamilies, services } from '@/data/services';

import { ArrowRight } from './Icons';
import { Reveal } from './Reveal';
import styles from './ServiceGrid.module.css';

/** Les six prestations, regroupées en deux familles et illustrées. */
export function ServiceGrid() {
  return (
    <div className={styles.families}>
      {serviceFamilies.map((family) => {
        const items = services.filter((service) => service.family === family.id);
        return (
          <section key={family.id} className={styles.family} aria-labelledby={`famille-${family.id}`}>
            <Reveal className={styles.familyHead}>
              <p className={styles.familyLabel}>{family.label}</p>
              <h3 id={`famille-${family.id}`} className={`h3 ${styles.familyTitle}`}>
                {family.title}
              </h3>
              <p className={styles.familyText}>{family.text}</p>
            </Reveal>

            <ul className={styles.grid}>
              {items.map((service, index) => (
                <Reveal as="li" key={service.slug} className={styles.item} delay={index * 80}>
                  <article className={styles.card}>
                    <div className={`photo ${styles.photo}`}>
                      <Image
                        src={service.image.src}
                        alt={service.image.alt}
                        width={1600}
                        height={1062}
                        sizes="(min-width: 1000px) 380px, (min-width: 700px) 50vw, 100vw"
                      />
                    </div>
                    <div className={styles.body}>
                      <h4 className="h4">
                        <Link href={`/services/${service.slug}`} className={styles.link}>
                          {service.title}
                        </Link>
                      </h4>
                      <p className={styles.promise}>{service.promise}</p>
                      {service.tools ? (
                        <ul className={styles.tools} aria-label="Outils">
                          {service.tools.map((tool) => (
                            <li key={tool} className={styles.tool}>
                              {tool}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      <span className={styles.more} aria-hidden="true">
                        Découvrir
                        <ArrowRight width={14} height={14} />
                      </span>
                    </div>
                  </article>
                </Reveal>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
