export type ServiceFamily = 'creer' | 'automatiser';

export const serviceFamilies: readonly {
  readonly id: ServiceFamily;
  readonly label: string;
  readonly title: string;
  readonly text: string;
}[] = [
  {
    id: 'creer',
    label: 'Créer',
    title: 'Sites, boutiques et applications',
    text: 'Votre présence en ligne, du site vitrine à l’application mobile publiée sur les stores.',
  },
  {
    id: 'automatiser',
    label: 'Automatiser & être visible',
    title: 'IA, automatisations et référencement',
    text: 'Gagner du temps sur les tâches répétitives et être trouvé, sur Google comme dans les réponses des IA.',
  },
];

export type Service = {
  readonly slug: string;
  readonly index: string;
  readonly title: string;
  readonly promise: string;
  readonly audience: string;
  readonly benefit: string;
  /** Objectif de conception, formulé honnêtement — jamais un résultat client garanti. */
  readonly objective: { readonly label: string; readonly value: string };
  readonly tags: readonly string[];
  readonly intro: string;
  readonly deliverables: readonly string[];
  readonly approach: readonly { readonly title: string; readonly text: string }[];
  /** Photographie d'illustration (1600 x 1062). */
  readonly image: { readonly src: string; readonly alt: string };
  /** Famille d'offre, pour regrouper les prestations à l'affichage. */
  readonly family: ServiceFamily;
  /** Outils et plateformes cités, quand ils parlent au client. */
  readonly tools?: readonly string[];
  /** Type de projet présélectionné dans le formulaire de devis. */
  readonly quoteType: string;
  /** Prix de départ affiché, ou `null` quand le projet est chiffré sur devis. */
  readonly priceFrom: string | null;
};

export const services: readonly Service[] = [
  {
    slug: 'sites-web',
    family: 'creer',
    image: {
      src: '/images/site-vitrine.webp',
      alt: 'Un site vitrine de fleuriste affiché sur un ordinateur portable et sur un téléphone, posés sur un comptoir fleuri.',
    },
    quoteType: 'site-vitrine',
    priceFrom: '230 €',
    index: '01',
    title: 'Sites web',
    promise: 'Un site vitrine qui explique votre métier et déclenche la prise de contact.',
    audience: 'Artisans, professions libérales, PME, studios et indépendants.',
    benefit:
      'Un site clair, rapide et crédible, dont chaque section pousse le visiteur vers une action concrète : appeler, écrire ou demander un devis.',
    objective: { label: 'Objectif de conception', value: 'Chargement visé sous 2 s' },
    tags: ['Vitrine', 'Sur mesure', 'Responsive', 'Rédaction'],
    intro:
      'Un site vitrine n’a que quelques secondes pour être compris. Nous partons de votre activité réelle — ce que vous vendez, à qui, et pourquoi on vous choisit — puis nous construisons une structure de page qui répond à ces questions dans l’ordre où le visiteur se les pose.',
    deliverables: [
      'Arborescence et structure de contenu',
      'Design sur mesure, décliné mobile et desktop',
      'Intégration responsive et accessible',
      'Formulaire de contact fonctionnel',
      'Optimisation technique SEO de base',
      'Mise en ligne, nom de domaine et hébergement',
      'Prise en main et documentation',
    ],
    approach: [
      {
        title: 'Comprendre avant de dessiner',
        text: 'Un premier échange sert à cadrer votre offre, vos clients et vos concurrents. Le design vient après, jamais avant.',
      },
      {
        title: 'Une page, un objectif',
        text: 'Chaque section a une raison d’exister. Si elle ne rapproche pas le visiteur de la prise de contact, elle est retirée.',
      },
      {
        title: 'Un site que vous gardez la main dessus',
        text: 'Les contenus modifiables sont identifiés dès la conception pour que vous restiez autonome après la livraison.',
      },
    ],
  },
  {
    slug: 'e-commerce',
    family: 'creer',
    image: {
      src: '/images/boutique-en-ligne.webp',
      alt: 'Une main tient un téléphone ouvert sur la fiche produit d’un mug, à côté du colis qui vient d’arriver.',
    },
    quoteType: 'e-commerce',
    priceFrom: null,
    index: '02',
    title: 'E-commerce',
    promise: 'Une boutique en ligne lisible, rassurante et pensée pour aller jusqu’au paiement.',
    audience: 'Commerçants, créateurs, marques et petites structures de vente en ligne.',
    benefit:
      'Un catalogue structuré, des fiches produit qui répondent aux objections et un tunnel d’achat réduit au strict nécessaire.',
    objective: { label: 'Objectif de conception', value: 'Tunnel d’achat en 3 étapes' },
    tags: ['Catalogue', 'Paiement', 'Tunnel', 'Logistique'],
    intro:
      'Une boutique ne se juge pas à son nombre de fonctionnalités mais au nombre de frictions qu’elle supprime. Nous concevons le parcours d’achat à partir des questions que se pose réellement un acheteur : est-ce que c’est pour moi, combien ça coûte, quand je le reçois, et que se passe-t-il si ça ne va pas.',
    deliverables: [
      'Architecture du catalogue et des catégories',
      'Modèle de fiche produit orienté conversion',
      'Panier et tunnel de commande simplifiés',
      'Intégration d’une solution de paiement',
      'Gestion des stocks et des commandes',
      'Pages légales liées à la vente en ligne',
      'Formation à la gestion quotidienne',
    ],
    approach: [
      {
        title: 'Le catalogue avant l’esthétique',
        text: 'Une boutique mal rangée ne se rattrape pas au design. Nous structurons d’abord les catégories, les filtres et les variantes.',
      },
      {
        title: 'Répondre aux objections dans la fiche',
        text: 'Livraison, retours, matières, tailles, délais : les informations qui bloquent l’achat sont placées avant le bouton, pas après.',
      },
      {
        title: 'Un tunnel court et honnête',
        text: 'Aucun frais surprise en fin de parcours, aucune étape ajoutée sans raison commerciale.',
      },
    ],
  },
  {
    slug: 'applications-mobiles',
    family: 'creer',
    image: {
      src: '/images/app-mobile.webp',
      alt: 'Deux téléphones affichent une application de réservation : le choix d’une date puis l’écran de confirmation.',
    },
    quoteType: 'application',
    priceFrom: null,
    index: '03',
    title: 'Applications mobiles',
    promise: 'Une application iOS et Android simple à utiliser, pensée pour un usage précis.',
    audience:
      'Entreprises, commerces et porteurs de projet qui veulent un outil dans la poche de leurs clients ou de leurs équipes.',
    benefit:
      'Une application multiplateforme, publiée sur l’App Store et Google Play, avec un espace d’administration pour gérer les contenus sans développeur.',
    objective: { label: 'Objectif de conception', value: 'Une seule base pour iOS et Android' },
    tags: ['iOS', 'Android', 'Multiplateforme', 'Publication stores'],
    intro:
      'Une bonne application ne fait pas tout : elle fait une chose utile, très bien, et donne envie d’y revenir. Nous partons du geste que vos utilisateurs répètent — réserver, commander, suivre, signaler — et nous construisons l’application autour de ce parcours.',
    deliverables: [
      'Cadrage des parcours et maquettes interactives',
      'Application iOS et Android à partir d’une base commune',
      'Comptes utilisateurs, notifications et paiement si nécessaire',
      'Espace d’administration ou connexion à vos outils',
      'Publication sur l’App Store et Google Play',
      'Suivi des versions et maintenance',
    ],
    approach: [
      {
        title: 'Un parcours avant des écrans',
        text: 'Nous dessinons d’abord le chemin le plus court entre l’ouverture de l’application et le service rendu. Les écrans en découlent.',
      },
      {
        title: 'Tester tôt sur un vrai téléphone',
        text: 'Une version d’essai est installée sur votre téléphone dès les premières semaines, pour juger sur pièce plutôt que sur maquette.',
      },
      {
        title: 'Une application qui reste à jour',
        text: 'Les stores et les systèmes évoluent chaque année : la maintenance et les mises à jour sont prévues dès le devis.',
      },
    ],
  },
  {
    slug: 'automatisation-ia',
    family: 'automatiser',
    image: {
      src: '/images/workflow-ia.webp',
      alt: 'Un écran affiche un workflow automatisé : e-mail reçu, déclencheur, traitement IA, tableur puis notification.',
    },
    quoteType: 'ia',
    priceFrom: null,
    index: '04',
    title: 'Automatisation IA',
    promise:
      'Vos tâches répétitives prises en charge par des scénarios fiables, avec n8n, Make ou Power Automate.',
    audience:
      'Équipes qui ressaisissent des données, relancent à la main, copient des e-mails dans un tableur ou jonglent entre plusieurs outils.',
    benefit:
      'Des scénarios qui relient vos outils entre eux — CRM, e-mail, tableurs, facturation, formulaires — et confient à l’IA le tri, la synthèse ou la rédaction quand c’est utile.',
    objective: { label: 'Objectif de conception', value: 'Chaque scénario documenté et supervisé' },
    tags: ['n8n', 'Make', 'Power Automate', 'Zapier', 'API'],
    tools: ['n8n', 'Make', 'Power Automate', 'Zapier'],
    intro:
      'Une automatisation rentable commence par une tâche que quelqu’un refait chaque jour. Nous la décrivons avec vous étape par étape, puis nous choisissons l’outil adapté — n8n, Make, Power Automate ou Zapier — selon vos logiciels, votre volume et vos contraintes de données.',
    deliverables: [
      'Cartographie des tâches à automatiser',
      'Choix de l’outil : n8n, Make, Power Automate ou Zapier',
      'Connexion à vos logiciels et à leurs API',
      'Étapes d’IA : tri, extraction, synthèse, rédaction',
      'Alertes en cas d’erreur et reprise manuelle',
      'Documentation et passation à votre équipe',
    ],
    approach: [
      {
        title: 'Partir du temps perdu',
        text: 'Nous chiffrons avec vous le temps passé sur chaque tâche. Une automatisation qui ne fait pas gagner de temps n’est pas construite.',
      },
      {
        title: 'L’outil qui convient à vos logiciels',
        text: 'Microsoft 365 appelle souvent Power Automate, des données sensibles orientent vers n8n auto-hébergé, une petite équipe gagne en simplicité avec Make.',
      },
      {
        title: 'Rien ne casse en silence',
        text: 'Chaque scénario prévient quand il échoue et peut être repris à la main. Vous savez toujours ce qui s’est exécuté.',
      },
    ],
  },
  {
    slug: 'agents-ia',
    family: 'automatiser',
    image: {
      src: '/images/assistant-ia.webp',
      alt: 'Une cliente échange avec l’assistant IA d’une boutique sur son téléphone : questions, réservation et confirmation.',
    },
    quoteType: 'agent-ia',
    priceFrom: null,
    index: '05',
    title: 'Agents IA',
    promise:
      'Des assistants qui répondent, qualifient et agissent dans vos outils, dans un cadre que vous fixez.',
    audience:
      'Structures qui reçoivent beaucoup de questions, de demandes de devis ou de documents à traiter.',
    benefit:
      'Un agent formé sur vos propres informations — offres, tarifs, procédures — qui répond 24 h sur 24, prépare les dossiers et passe la main à un humain quand il le faut.',
    objective: { label: 'Objectif de conception', value: 'Périmètre d’action écrit et limité' },
    tags: ['Assistant client', 'Qualification', 'Base de connaissances', 'Garde-fous'],
    tools: ['OpenAI', 'Anthropic', 'Mistral'],
    intro:
      'Un agent IA n’est pas un gadget de démonstration : c’est un collaborateur qui suit une procédure. Nous définissons avec vous ce qu’il sait, ce qu’il a le droit de faire dans vos outils et à quel moment il doit s’arrêter pour vous laisser la main.',
    deliverables: [
      'Cadrage des missions et des limites de l’agent',
      'Base de connaissances construite sur vos contenus',
      'Intégration sur votre site, WhatsApp, e-mail ou outil interne',
      'Actions connectées : agenda, CRM, devis, tickets',
      'Garde-fous, validation humaine et journal des échanges',
      'Suivi de la qualité et des coûts d’usage',
    ],
    approach: [
      {
        title: 'Une mission, pas un chatbot générique',
        text: 'L’agent est conçu pour une tâche précise : répondre aux questions fréquentes, qualifier une demande, préparer un devis ou trier des documents.',
      },
      {
        title: 'Des limites explicites',
        text: 'Ce qu’il peut répondre, ce qu’il doit refuser et ce qui repasse par un humain sont écrits avant le développement.',
      },
      {
        title: 'Données maîtrisées',
        text: 'Le modèle utilisé, le lieu de traitement des données et leur durée de conservation sont documentés dès le cadrage.',
      },
    ],
  },
  {
    slug: 'seo-geo',
    family: 'automatiser',
    image: {
      src: '/images/seo-geo.webp',
      alt: 'Un ordinateur et un téléphone affichent une page de résultats de recherche et une réponse générée par l’IA.',
    },
    quoteType: 'seo',
    priceFrom: null,
    index: '06',
    title: 'SEO & GEO',
    promise: 'Être trouvé sur Google et cité dans les réponses de ChatGPT, Perplexity ou Gemini.',
    audience:
      'Sites existants peu visibles, structures qui préparent une refonte ou veulent apparaître dans les réponses des IA.',
    benefit:
      'Un site techniquement sain, des contenus structurés pour les moteurs de recherche et pour les moteurs génératifs, et une refonte qui préserve ce que vous avez déjà gagné.',
    objective: { label: 'Objectif de conception', value: 'Visible sur Google et dans les IA' },
    tags: ['SEO', 'GEO', 'Audit', 'Refonte', 'Contenu'],
    tools: ['Google', 'ChatGPT', 'Perplexity', 'Gemini'],
    intro:
      'Le référencement se joue désormais sur deux terrains : les résultats de Google, et les réponses rédigées par les IA. Le SEO travaille la structure, la vitesse et les contenus ; le GEO (Generative Engine Optimization) rend vos informations claires, sourcées et faciles à citer pour ChatGPT, Perplexity, Gemini ou les aperçus IA de Google.',
    deliverables: [
      'Audit technique, sémantique et éditorial',
      'Optimisation SEO : structure, vitesse, maillage, balisage',
      'Optimisation GEO : contenus citables, FAQ, données structurées',
      'Fiche d’établissement et cohérence des informations en ligne',
      'Refonte avec plan de redirections si nécessaire',
      'Suivi de l’indexation et de la visibilité dans les IA',
    ],
    approach: [
      {
        title: 'Inventorier avant de changer',
        text: 'Les pages qui apportent déjà du trafic sont repérées et protégées. Rien n’est supprimé sans plan de redirection écrit.',
      },
      {
        title: 'Écrire pour être cité',
        text: 'Les IA reprennent les réponses claires, précises et attribuables : qui vous êtes, ce que vous faites, où, à quel prix. Nous structurons vos pages en ce sens.',
      },
      {
        title: 'Mesurer après la mise en ligne',
        text: 'Indexation, positions, erreurs et présence dans les réponses des IA sont suivies dans les semaines qui suivent.',
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
