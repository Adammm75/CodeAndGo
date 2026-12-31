import type { Metadata } from 'next';

import { FinalCta } from '@/components/FinalCta';
import { JsonLd } from '@/components/JsonLd';
import { PageHeader } from '@/components/PageHeader';
import { ProjectFilter } from '@/components/ProjectFilter';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Réalisations',
  description:
    'Sites en ligne conçus par CodeAndGo : auto-école, entreprise de nettoyage, torréfacteur, plateforme éducative et boutique de mode. Chaque projet est consultable directement.',
  path: '/realisations',
});

export default function RealisationsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Accueil', path: '/' },
          { name: 'Réalisations', path: '/realisations' },
        ])}
      />

      <PageHeader
        title={
          <>
            Des projets pensés <span className="gradient-text">avant d’être dessinés.</span>
          </>
        }
        lead="Tous en ligne, tous consultables en un clic."
        breadcrumb={[
          { label: 'Accueil', href: '/' },
          { label: 'Réalisations', href: '/realisations' },
        ]}
      />

      <section className="section" aria-label="Liste des réalisations">
        <div className="container">
          <h2 className="sr-only">Nos projets</h2>
          <ProjectFilter />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
