import type { CSSProperties } from 'react';

/**
 * Sélection de projets.
 *
 * Les projets listés ici sont des sites RÉELLEMENT EN LIGNE : le champ `url`
 * pointe vers la version publique, consultable par le visiteur. Rien n'est
 * décrit qui ne soit pas vérifiable sur le site lui-même.
 *
 * Règle de publication : aucun résultat commercial, aucune donnée chiffrée de
 * performance et aucun témoignage ne peuvent être ajoutés ici sans accord écrit
 * du client concerné. Le champ `demo` reste disponible pour un éventuel concept
 * interne, affiché alors explicitement comme tel.
 */

export type ProjectCategory = 'Site vitrine' | 'E-commerce' | 'Refonte & SEO' | 'Solutions IA';

/** Couleurs relevées sur le site du client, pour habiller sa carte. */
export type ProjectTheme = {
  readonly bg: string;
  readonly ink: string;
  /** Bouton principal. */
  readonly accent: string;
  readonly accentInk: string;
  /** Deux bandes inclinées derrière la maquette. */
  readonly stripes: readonly [string, string];
  /** Lueur de l'en-tête de la fiche, sur fond nuit. */
  readonly glow: string;
};

export type Project = {
  readonly slug: string;
  readonly theme: ProjectTheme;
  readonly title: string;
  readonly category: ProjectCategory;
  readonly year: string;
  readonly summary: string;
  readonly context: string;
  readonly answer: readonly string[];
  readonly tech: readonly string[];
  /** Capture du site publié (1600 x 1000). */
  readonly image: string;
  /** Aperçu flouté minuscule (16x10) encodé en base64, pour éviter le trou blanc. */
  readonly blur: string;
  /** Capture du site sur téléphone (560 x 3015), pour les maquettes animées. */
  readonly mobile?: string;
  /** Métier du client, en deux ou trois mots. */
  readonly kind?: string;
  /** Une phrase, pour les aperçus. */
  readonly pitch?: string;
  /** Adresse publique du site en ligne. `null` pour un concept interne. */
  readonly url: string | null;
  /** Nom de domaine affiché à côté du lien, sans protocole. */
  readonly host: string | null;
  /** true = concept interne, affiché comme tel. */
  readonly demo: boolean;
};

export const projects: readonly Project[] = [
  {
    slug: 'b2d-conduite',
    theme: {
      bg: '#1746ae',
      ink: '#ffffff',
      accent: '#d3181c',
      accentInk: '#ffffff',
      stripes: ['#ffffff', '#d3181c'],
      glow: 'rgba(23, 70, 174, 0.75)',
    },
    image: '/realisations/b2d-conduite.webp',
    mobile: '/realisations/mobile/b2d-conduite.webp',
    kind: 'auto-école',
    pitch: 'Le futur élève trouve sa formule, son tarif et s’inscrit sans téléphoner.',
    blur: 'data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAADwAQCdASoQAAoAA4BaJZACdAEQatw1k0AA/rhF+VS8FRY2BP6rj7yjWFm7P0CGD6oesxj+cUtDt9Iu8UYFr9cmExCZOO91SGIv2X4o7TDt/horbXKtsCdvC3ZqR8QGK2QPN6vXQDDgAA==',
    title: 'B2D Conduite',
    category: 'Site vitrine',
    year: '2026',
    summary:
      'Le site d’une auto-école du Val-d’Oise, construit pour que le futur élève trouve sa formule, son tarif et son bouton d’inscription sans jamais téléphoner.',
    context:
      'Une auto-école certifiée Qualiopi à Montigny-lès-Cormeilles, avec sept formations distinctes — permis B manuelle et automatique, conduite accompagnée, conduite supervisée, perfectionnement, code de la route et voiture sans permis. Autant de formules dont les différences, les prérequis et les prix se racontaient jusque-là au comptoir ou au téléphone.',
    answer: [
      'Une page d’accueil qui pose d’emblée les trois repères attendus : la certification Qualiopi, le paiement en trois fois et le code en ligne illimité.',
      'Un catalogue de sept formations où chaque formule dispose de sa propre page : public visé, déroulé, durée et tarif, pour que la comparaison se fasse seule.',
      'Une inscription en ligne accessible depuis n’importe quel point du parcours, et un forfait mis en avant avec son prix barré lorsqu’une remise est active.',
      'Une structure de page locale — adresse, zone desservie, données structurées — pour les recherches « auto-école » aux alentours de Montigny-lès-Cormeilles.',
    ],
    tech: ['Next.js', 'TypeScript', 'Inscription en ligne', 'SEO local', 'Données structurées'],
    url: 'https://b2-d-conduite-auto-ecole-tihj.vercel.app/',
    host: 'b2-d-conduite-auto-ecole-tihj.vercel.app',
    demo: false,
  },
  {
    slug: 'dao-cleaning',
    theme: {
      bg: '#dff1fa',
      ink: '#0b2f47',
      accent: '#0b6ca3',
      accentInk: '#ffffff',
      stripes: ['#0b6ca3', '#f4713f'],
      glow: 'rgba(11, 108, 163, 0.7)',
    },
    image: '/realisations/dao-cleaning.webp',
    mobile: '/realisations/mobile/dao-cleaning.webp',
    kind: 'entreprise de nettoyage',
    pitch: 'Bureaux ou Airbnb : un devis qui démarre en quelques clics.',
    blur: 'data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAAAwAgCdASoQAAoAA4BaJQBOj+ADA03ZLgUBEAD+8hZcATKnY+bH2VMdJeIYm4HnLn3GGEjsyGyA9XPb4HV/5pVc2qvA/7IPvMuCLYmrPCwwJniM1R0pkjgA',
    title: 'DAO Cleaning',
    category: 'Site vitrine',
    year: '2026',
    summary:
      'Le site d’une entreprise de nettoyage parisienne, pensé pour qu’un gestionnaire de bureaux ou un hôte Airbnb obtienne un devis en quelques clics.',
    context:
      'Une entreprise de nettoyage active à Paris et en petite couronne, avec des clients très différents : bureaux, restaurants, copropriétés, logements en courte durée, fins de chantier. Chacun arrive avec sa propre question — le prix, la fréquence, la confiance dans la personne qui aura les clés.',
    answer: [
      'Deux portes d’entrée dès l’accueil : les locaux professionnels d’un côté, la location courte durée de l’autre, chacune avec son propre argumentaire.',
      'Un devis qui démarre en dix secondes : type de local et fréquence choisis directement sur la page d’accueil, avant même d’avoir à se présenter.',
      'Huit formules affichées avec un prix de départ quand il existe, pour que le visiteur se situe sans attendre un rappel.',
      'Des preuves issues du terrain plutôt que des images de banque : vidéos d’intervention, photos avant / après, engagements écrits et avis Google.',
    ],
    tech: ['Next.js', 'Devis en ligne', 'WhatsApp', 'SEO local'],
    url: 'https://www.daocleaning.fr/',
    host: 'daocleaning.fr',
    demo: false,
  },
  {
    slug: 'baak-cafe',
    theme: {
      bg: '#12100d',
      ink: '#f4ead8',
      accent: '#f0e4cb',
      accentInk: '#1b1409',
      stripes: ['#b98b4b', '#4d3018'],
      glow: 'rgba(150, 104, 48, 0.55)',
    },
    image: '/realisations/baak-cafe.webp',
    mobile: '/realisations/mobile/baak-cafe.webp',
    kind: 'torréfacteur parisien',
    pitch: 'Une seule boutique, pour les professionnels et les particuliers.',
    blur: 'data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAADwAQCdASoQAAoAA4BaJZQAAxamVdjz4AAA/vavm583D7MMw8syjrl4CMF+aaQrmE+Dod88ch9MuSylgNruu6sInAA=',
    title: 'Baak Café',
    category: 'E-commerce',
    year: '2026',
    summary:
      'La boutique d’un torréfacteur parisien qui vend aux cafés, hôtels et restaurants comme aux particuliers, avec un seul catalogue et deux grilles de prix.',
    context:
      'Une maison parisienne fondée en 2009 qui fournit les comptoirs de la capitale et vend aussi ses paquets aux particuliers. Deux publics, deux façons d’acheter — au kilo et hors taxes pour un restaurant, au paquet et toutes taxes comprises pour la maison — qui devaient cohabiter sans se gêner.',
    answer: [
      'Un sélecteur Particulier / Pro (HT) dans l’en-tête : le même catalogue bascule entre les prix TTC et les tarifs professionnels hors taxes.',
      'Une carte de cinq cafés présentée comme au comptoir : composition, profil en bouche et prix au kilo, lisibles d’un coup d’œil.',
      'Un parcours dédié aux établissements, avec l’offre de bienvenue, les machines et un contact direct sur WhatsApp.',
      'Un récit court de la torréfaction — grains, cuisson, emballage — pour justifier le prix sans ralentir l’achat.',
    ],
    tech: ['Next.js', 'Boutique en ligne', 'Tarifs pro HT', 'WhatsApp'],
    url: 'https://baak-cafe-site-internet.vercel.app/',
    host: 'baak-cafe-site-internet.vercel.app',
    demo: false,
  },
  {
    slug: 'logbook',
    theme: {
      bg: '#f4f1e2',
      ink: '#00414c',
      accent: '#00545f',
      accentInk: '#ffffff',
      stripes: ['#00545f', '#f3c15f'],
      glow: 'rgba(0, 112, 124, 0.65)',
    },
    image: '/realisations/logbook.webp',
    blur: 'data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAAAQAgCdASoQAAoAAwBSJZgC7AEVchWiTY6gAP73WrCNCYHoDaIkQh6R2N/JYUjansCeCtUM2AVepNR/Ro7dspqVtib+GeF4lBHzOzQ/MbcL+NkfHlx59w/Lv3GUVXC3TkPyUMyVVo55hpbM6AAAAA==',
    title: 'Logbook',
    category: 'Solutions IA',
    year: '2026',
    summary:
      'Une plateforme éducative où les enseignants corrigent à la voix, et où l’IA synthétise leurs commentaires sans jamais décider à leur place.',
    context:
      'La correction écrite prend du temps et se lit mal. Un enseignant annote des dizaines de copies, l’élève parcourt la note et referme sa feuille. Tout le travail de l’un se perd sur le trajet vers l’autre.',
    answer: [
      'Un enregistrement vocal attaché à chaque copie, partagé aux élèves par un QR code unique valable toute l’année — aucun compte à créer côté élève.',
      'Des tableaux de bord qui agrègent les commentaires par compétence, par élève et par classe, à partir des critères d’évaluation de l’enseignant.',
      'Une génération d’appréciations de bulletin construite sur les corrections orales déjà dictées, que l’enseignant relit et corrige avant publication.',
      'Un cadre explicite : hébergement en France, conformité RGPD, et l’enseignant qui garde la main à chaque étape de la chaîne.',
    ],
    tech: ['Application web', 'Traitement audio', 'IA de synthèse', 'Tableaux de bord', 'RGPD'],
    url: 'https://www.logbook.education/',
    host: 'logbook.education',
    demo: false,
  },
  {
    slug: 'maivana-editions',
    theme: {
      bg: '#4b4036',
      ink: '#f6eee2',
      accent: '#f0e2c8',
      accentInk: '#2c241c',
      stripes: ['#b08d4f', '#74634f'],
      glow: 'rgba(176, 141, 79, 0.45)',
    },
    image: '/realisations/maivana-editions.webp',
    blur: 'data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAACwAQCdASoQAAoAAwBSJYwCdADB4IsgAP7R8RYwgagvhddZFvdUfbILV0x/KP1EXQvxJ+n5XqbTHJoFWh4A0c3VRIAAAA==',
    title: 'Maïvana Éditions',
    category: 'E-commerce',
    year: '2026',
    summary:
      'Une boutique de mode pudique conçue comme une revue : on lit la fabrication d’une pièce avant d’en voir le prix.',
    context:
      'Une jeune marque avec une capsule très courte — deux pièces, deux coupes, quatre tailles. Trop peu de références pour un catalogue classique, où trois vignettes alignées auraient donné l’impression d’une boutique vide.',
    answer: [
      'Un parcours en éditions numérotées plutôt qu’en catalogue : la capsule se lit comme un numéro, avec sa ligne éditoriale et son ordre de lecture.',
      'Un récit de fabrication en cinq étapes, de la première question posée au tissu retenu, qui installe la valeur de la pièce avant l’affichage du prix.',
      'Deux patrons distincts — Standard et Curvy — présentés côte à côte avec leurs différences de construction, plutôt qu’une taille agrandie renommée.',
      'Un comité de rédaction où les clientes votent réellement les coloris et les cols des pièces à venir, avec une date de clôture affichée.',
    ],
    tech: ['Next.js', 'Catalogue éditorial', 'Guide des tailles', 'Consultations clientes'],
    url: 'https://maivana-boutique-fisk.vercel.app/editions',
    host: 'maivana-boutique-fisk.vercel.app',
    demo: false,
  },
];

/**
 * Catégories déduites des projets réellement publiés : aucun filtre ne peut
 * donc renvoyer une grille vide.
 */
export const projectCategories: readonly ProjectCategory[] = [
  ...new Set(projects.map((project) => project.category)),
];

/** Variables CSS lues par les cartes et les fiches. */
export function themeStyle({ theme }: Project): CSSProperties {
  return {
    '--card-bg': theme.bg,
    '--card-ink': theme.ink,
    '--card-accent': theme.accent,
    '--card-accent-ink': theme.accentInk,
    '--stripe-1': theme.stripes[0],
    '--stripe-2': theme.stripes[1],
  } as CSSProperties;
}

/** Nom affiché dans la barre du navigateur : le domaine s'il est propre au client. */
export function displayHost({ host, title }: Project): string {
  return host && !host.endsWith('.vercel.app') ? host : title;
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
