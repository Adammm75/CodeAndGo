import Image from 'next/image';
import Link from 'next/link';

import { displayHost, projects, themeStyle } from '@/data/projects';

import { ArrowRight, ArrowUpRight } from './Icons';
import { Browser, PhoneFrame } from './Mockups';
import styles from './ProjectStack.module.css';

/**
 * Réalisations en pile : chaque carte vient recouvrir la précédente. Elle porte
 * les couleurs du site du client, pas les nôtres.
 */
export function ProjectStack() {
  const items = projects.filter((project) => project.mobile);

  return (
    <ul className={styles.stack} data-stack>
      {items.map((project) => (
        <li key={project.slug} className={styles.slot}>
          <article className={`reveal ${styles.card}`} style={themeStyle(project)}>
            <div className={styles.copy}>
              <p className={styles.kind}>{project.kind}</p>
              <h3 className={styles.title}>{project.title}</h3>
              <p className={styles.text}>{project.pitch}</p>
              <div className={styles.links}>
                <Link href={`/realisations/${project.slug}`} className={styles.main}>
                  Voir le projet
                  <ArrowRight />
                </Link>
                {project.url ? (
                  <a
                    href={project.url}
                    className={styles.live}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`Ouvrir le site ${project.title} (nouvel onglet)`}
                  >
                    Site en ligne
                    <ArrowUpRight />
                  </a>
                ) : null}
              </div>
            </div>

            <div className={styles.visual}>
              <Browser host={displayHost(project)} className={styles.browser}>
                <Image
                  src={project.image}
                  alt=""
                  width={1600}
                  height={1000}
                  sizes="(min-width: 900px) 640px, 100vw"
                />
              </Browser>
              <PhoneFrame className={styles.phone}>
                <Image
                  src={project.mobile ?? ''}
                  alt=""
                  width={560}
                  height={3015}
                  className={styles.pan}
                  sizes="220px"
                />
              </PhoneFrame>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
