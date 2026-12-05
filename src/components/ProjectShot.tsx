import Image from 'next/image';

import type { Project } from '@/data/projects';

import styles from './ProjectShot.module.css';

type Props = {
  project: Project;
  /** Grand format : la carte occupe toute la largeur de la grille. */
  featured?: boolean;
  /** À activer uniquement pour une image visible au chargement (page projet). */
  priority?: boolean;
};

/**
 * Capture réelle du site publié, dans un cadre de navigateur sobre.
 * L'image est décorative (le titre et le résumé du projet sont juste à côté),
 * d'où l'`alt` vide plutôt qu'une description redondante à l'oral.
 */
export function ProjectShot({ project, featured = false, priority = false }: Props) {
  return (
    <div className={styles.frame}>
      <div className={styles.bar} aria-hidden="true">
        <span className={styles.dots}>
          <span />
          <span />
          <span />
        </span>
        {project.host ? <span className={styles.address}>{project.host}</span> : null}
      </div>
      <Image
        src={project.image}
        alt=""
        width={1600}
        height={1000}
        className={styles.image}
        sizes={featured ? '(min-width: 1200px) 1140px, 100vw' : '(min-width: 900px) 50vw, 100vw'}
        placeholder="blur"
        blurDataURL={project.blur}
        priority={priority}
        loading={priority ? undefined : 'lazy'}
      />
    </div>
  );
}
