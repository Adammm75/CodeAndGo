import Link from 'next/link';

import type { Project } from '@/data/projects';

import { ArrowUpRight } from './Icons';
import { ProjectShot } from './ProjectShot';
import styles from './ProjectCard.module.css';

type Props = {
  project: Project;
  /** Grand format, réservé au premier projet de la grille. */
  featured?: boolean;
};

export function ProjectCard({ project, featured = false }: Props) {
  return (
    <article className={`${styles.card} ${featured ? styles.featured : ''}`}>
      <div className={styles.shot}>
        <ProjectShot project={project} featured={featured} />
      </div>

      <div className={styles.body}>
        <p className={styles.meta}>
          {project.category} · {project.year}
          {project.demo ? <span className="demo-flag"> · Concept de démonstration</span> : null}
        </p>

        <h3 className={`h3 ${styles.title}`}>
          {/* Le lien couvre toute la carte, tout en restant un lien unique et nommé. */}
          <Link href={`/realisations/${project.slug}`} className={styles.link}>
            {project.title}
          </Link>
        </h3>

        <p className={styles.summary}>{project.summary}</p>

        {/* Ancre réelle, placée au-dessus de la zone cliquable de la carte :
            le visiteur peut ouvrir le site publié sans passer par la fiche. */}
        {project.url ? (
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className={styles.live}
            aria-label={`Ouvrir le site ${project.title} dans un nouvel onglet`}
          >
            Voir le site en ligne
            <ArrowUpRight width={14} height={14} />
          </a>
        ) : null}
      </div>
    </article>
  );
}
