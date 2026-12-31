/**
 * Source unique de vérité pour l'identité, les coordonnées et la navigation.
 * Toute modification de contenu transverse doit passer par ce fichier.
 */

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.codeandgo.fr').replace(
  /\/$/,
  '',
);

export const site = {
  name: 'CodeAndGo',
  legalName: 'CodeAndGo',
  tagline: 'Agence web & solutions IA · France',
  promise: 'Agence web & IA : sites, applications, automatisations',
  intro:
    'Sites internet, applications mobiles, automatisations et agents IA : des outils rapides et pensés pour transformer l’intérêt de vos visiteurs en prises de contact.',
  description:
    'Agence web & IA indépendante en France : sites internet, applications mobiles, automatisations (n8n, Make), agents IA et référencement SEO & GEO.',
  availability: 'Studio indépendant · Projets ouverts',
  founder: {
    name: 'Adam Mekkiou',
    role: 'Développeur web full stack freelance',
    secondaryRole: 'Product Owner IA & Blockchain',
    /**
     * Adresse du profil LinkedIn (https://www.linkedin.com/in/…). Le lien
     * apparaît sur la page « À propos » et en pied de page dès qu'elle est
     * renseignée ; tant qu'elle est vide, rien n'est affiché.
     */
    linkedin: 'https://www.linkedin.com/in/mekkiou-a-b64021262/' as string,
  },
  contact: {
    phone: '06 05 87 80 58',
    phoneHref: 'tel:+33605878058',
    email: 'contact@codeandgo.fr',
    emailHref: 'mailto:contact@codeandgo.fr',
    /** Délai de réponse annoncé, repris tel quel partout sur le site. */
    response: '24 à 48\u00a0h ouvrées',
    /** Lien WhatsApp direct, avec un premier message prérempli. */
    whatsappHref: `https://wa.me/33605878058?text=${encodeURIComponent(
      'Bonjour CodeAndGo, je souhaite échanger au sujet de mon projet de site internet.',
    )}`,
    /**
     * Destinataires internes des formulaires (devis et contact).
     * Chaque demande part vers TOUTES ces adresses. La variable
     * d'environnement `ADMIN_EMAIL` peut les remplacer sans toucher au code.
     */
    notify: ['contact@codeandgo.fr', 'codeandgocontact@gmail.com', 'adam.mekkiou@outlook.fr'],
    area: 'France · à distance et sur site',
  },
  /**
   * Mentions obligatoires de l'éditeur. Chaque ligne apparaît sur la page
   * « Mentions légales » dès qu'elle est renseignée.
   */
  legal: { address: '' as string, siret: '106 875 925 00021' as string, vat: '' as string },
  socials: [
    { label: 'Instagram', brand: 'instagram', href: 'https://www.instagram.com/codeandgoo/' },
    { label: 'TikTok', brand: 'tiktok', href: 'https://www.tiktok.com/@codeandgoweb' },
  ],
  brand: {
    /* Logo sur son fond nuit, 512 px, pour les moteurs de recherche. À l'écran,
       le site utilise le tracé vectoriel (`LogoMark`). L'original est conservé
       hors du dossier servi, dans `assets-source/brand/`. */
    square: '/brand/logo-512.png',
    /* Carte de partage au format attendu par les reseaux (1200x630), et non
       le logo carre : un logo 1:1 est recadre au centre par la plupart des
       plateformes. */
    ogImage: '/og-codeandgo.jpg',
  },
} as const;

export type NavItem = { readonly label: string; readonly href: string };

export const mainNav: readonly NavItem[] = [
  { label: 'Accueil', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Réalisations', href: '/realisations' },
  { label: 'Formules', href: '/tarifs' },
  { label: 'À propos', href: '/a-propos' },
  { label: 'Contact', href: '/contact' },
];

export const legalNav: readonly NavItem[] = [
  { label: 'Mentions légales', href: '/mentions-legales' },
  { label: 'Confidentialité', href: '/confidentialite' },
  { label: 'Cookies', href: '/cookies' },
];

/** Signaux de réassurance — capacités de travail, jamais des résultats chiffrés. */
export const reassurance: readonly string[] = [
  '100 % responsive',
  'SEO prêt dès la conception',
  'Performance optimisée',
  'Accompagnement personnalisé',
  'Livraison clé en main',
];

export const values: readonly { title: string; text: string }[] = [
  {
    title: 'Création',
    text: 'Chaque projet part d’une page blanche : pas de gabarit recyclé, pas de mise en page interchangeable.',
  },
  {
    title: 'Performance',
    text: 'Un site rapide se lit, se parcourt et se retient. La vitesse fait partie du design, pas de l’optimisation finale.',
  },
  {
    title: 'Confiance',
    text: 'Un interlocuteur unique, des décisions expliquées et des étapes visibles du premier échange à la mise en ligne.',
  },
  {
    title: 'Clarté',
    text: 'Un message compris en quelques secondes vaut mieux qu’une prouesse graphique que personne ne déchiffre.',
  },
  {
    title: 'Proximité',
    text: 'Vous parlez directement à la personne qui conçoit et développe votre site, sans intermédiaire.',
  },
  {
    title: 'Transparence',
    text: 'Un périmètre écrit, un budget annoncé, des délais tenus et aucun coût qui apparaît en cours de route.',
  },
  {
    title: 'Sur mesure',
    text: 'L’interface suit votre activité et vos priorités commerciales, pas l’inverse.',
  },
  {
    title: 'Simplicité',
    text: 'Vous devez pouvoir mettre à jour vos contenus sans appeler un développeur.',
  },
  {
    title: 'Durabilité',
    text: 'Un socle technique maintenable, documenté et prêt à évoluer après la mise en ligne.',
  },
];
