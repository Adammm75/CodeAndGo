import type { Metadata } from 'next';
import Link from 'next/link';

import { LegalContent } from '@/components/LegalContent';
import { PageHeader } from '@/components/PageHeader';
import { site } from '@/data/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Cookies',
  description:
    'Ce site ne dépose aucun cookie. Détail de la mesure d’audience utilisée et des données mesurées.',
  path: '/cookies',
});

export default function CookiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Traceurs"
        title="Cookies"
        lead="Ce site ne dépose aucun cookie. Voici ce qui est mesuré, et comment."
        breadcrumb={[
          { label: 'Accueil', href: '/' },
          { label: 'Cookies', href: '/cookies' },
        ]}
      />

      <section className="section" aria-label="Politique relative aux cookies">
        <div className="container">
          <LegalContent updatedAt="31 décembre 2026">
            <h2>Aucun cookie</h2>
            <p>
              Le site {site.name} ne dépose <strong>aucun cookie</strong>, aucun traceur
              publicitaire ou de réseau social et n’enregistre rien dans la mémoire de votre
              navigateur. C’est pourquoi aucun bandeau de cookies ne s’affiche.
            </p>

            <h2>Mesure d’audience</h2>
            <p>
              Pour savoir combien de personnes visitent le site et quelles pages sont consultées,
              nous utilisons <strong>Vercel Web Analytics</strong>, l’outil de statistiques de
              Vercel. Il fonctionne sans cookie et produit uniquement des statistiques globales.
            </p>
            <p>Il mesure notamment :</p>
            <ul>
              <li>les pages consultées ;</li>
              <li>le site ou le lien de provenance ;</li>
              <li>le pays ;</li>
              <li>le type d’appareil, le navigateur et le système d’exploitation.</li>
            </ul>
            <p>
              Pour ne pas compter deux fois la même visite, Vercel calcule un code technique à
              partir de la requête envoyée par votre navigateur. Ce code est réinitialisé chaque
              jour : il ne permet pas de vous suivre d’un jour à l’autre, ni d’un site à l’autre.
              D’après Vercel, les visites enregistrées ne sont associées ni à une personne ni à une
              adresse IP.
            </p>
            <p>
              Le détail est publié par Vercel :{' '}
              <a
                href="https://vercel.com/docs/analytics/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
              >
                confidentialité de Vercel Web Analytics
              </a>{' '}
              (en anglais).
            </p>

            <h2>Polices et ressources externes</h2>
            <p>
              Les polices de caractères sont servies directement depuis notre propre hébergement.
              Votre navigateur ne contacte donc aucun serveur tiers pour les charger, ce qui évite
              toute transmission de votre adresse IP à un service externe.
            </p>

            <h2>Liens vers les réseaux sociaux</h2>
            <p>
              Les liens vers nos comptes Instagram, TikTok et LinkedIn sont de simples liens
              hypertexte : ils ne chargent aucun script tiers et ne déposent rien tant que vous ne
              les suivez pas. Une fois sur ces plateformes, leurs propres politiques s’appliquent.
            </p>

            <h2>Vos données personnelles</h2>
            <p>
              Le traitement des informations que vous nous transmettez volontairement est décrit sur
              la page <Link href="/confidentialite">Politique de confidentialité</Link>.
            </p>
          </LegalContent>
        </div>
      </section>
    </>
  );
}
