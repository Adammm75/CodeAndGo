import Image from 'next/image';

import { displayHost, themeStyle, type Project } from '@/data/projects';

import { Browser } from './Mockups';
import styles from './ProjectShot.module.css';

type Props = {
  project: Project;
  /** Grand format : la carte occupe toute la largeur de la grille. */
  featured?: boolean;
  /** À activer uniquement pour une image visible au chargement (page projet). */
  priority?: boolean;
};

/**
 * Capture réelle du site publié, dans un navigateur posé sur les couleurs du
 * client. L'image est décorative (le titre et le résumé sont juste à côté),
 * d'où l'`alt` vide plutôt qu'une description redondante à l'oral.
 */
export function ProjectShot({ project, featured = false, priority = false }: Props) {
  return (
    <div className={styles.panel} style={themeStyle(project)}>
      <Browser host={displayHost(project)} className={styles.browser}>
        <Image
          src={project.image}
          alt=""
          width={1600}
          height={1000}
          sizes={featured ? '(min-width: 1200px) 1140px, 100vw' : '(min-width: 900px) 50vw, 100vw'}
          placeholder="blur"
          blurDataURL={project.blur}
          priority={priority}
          loading={priority ? undefined : 'lazy'}
        />
      </Browser>
    </div>
  );
}
