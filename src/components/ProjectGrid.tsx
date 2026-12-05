import type { Project } from '@/data/projects';

import { ProjectCard } from './ProjectCard';
import { Reveal } from './Reveal';
import styles from './ProjectGrid.module.css';

type Props = {
  projects: readonly Project[];
  /** Met le premier projet en grand format. */
  featureFirst?: boolean;
};

export function ProjectGrid({ projects, featureFirst = true }: Props) {
  if (projects.length === 0) {
    return (
      <p className={styles.empty} role="status">
        Aucun projet ne correspond à ce filtre pour le moment. Essayez une autre catégorie ou
        affichez tous les projets.
      </p>
    );
  }

  return (
    <div className={styles.grid}>
      {projects.map((project, index) => {
        const featured = featureFirst && index === 0;
        return (
          <Reveal
            key={project.slug}
            className={featured ? styles.featuredSlot : undefined}
            delay={featured ? 0 : (index % 2) * 90}
          >
            <ProjectCard project={project} featured={featured} />
          </Reveal>
        );
      })}
    </div>
  );
}
