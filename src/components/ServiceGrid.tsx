import Image from 'next/image';
import Link from 'next/link';

import { services } from '@/data/services';

import { ArrowRight } from './Icons';
import { Reveal } from './Reveal';
import styles from './ServiceGrid.module.css';

/** Les quatre prestations, chacune illustrée par une situation concrète. */
export function ServiceGrid() {
  return (
    <ul className={styles.grid}>
      {services.map((service, index) => (
        <Reveal as="li" key={service.slug} className={styles.item} delay={(index % 2) * 90}>
          <article className={styles.card}>
            <div className={`photo ${styles.photo}`}>
              <Image
                src={service.image.src}
                alt={service.image.alt}
                width={1600}
                height={1062}
                sizes="(min-width: 900px) 50vw, 100vw"
              />
            </div>
            <div className={styles.body}>
              <h3 className="h3">
                <Link href={`/services/${service.slug}`} className={styles.link}>
                  {service.title}
                </Link>
              </h3>
              <p className={styles.promise}>{service.promise}</p>
              <p className={styles.audience}>{service.audience}</p>
              <span className={styles.more} aria-hidden="true">
                Découvrir
                <ArrowRight width={14} height={14} />
              </span>
            </div>
          </article>
        </Reveal>
      ))}
    </ul>
  );
}
