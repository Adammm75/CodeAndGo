export type FaqItem = { readonly id: string; readonly question: string; readonly answer: string };

export const faq: readonly FaqItem[] = [
  {
    id: 'delais',
    question: 'Combien de temps faut-il pour réaliser mon projet ?',
    answer:
      'Le délai dépend du périmètre et surtout de la disponibilité de vos contenus : textes, photos et informations légales. Il est fixé ensemble et inscrit dans le devis avant le démarrage. Un projet e-commerce ou une refonte à fort enjeu SEO se planifie au cas par cas, après un atelier de cadrage.',
  },
  {
    id: 'paiement',
    question: 'Comment se déroule le paiement ?',
    answer:
      'Le devis est gratuit et sans engagement : vous ne payez rien tant que le périmètre n’est pas écrit et validé par vos soins. Le montant peut ensuite être réglé en plusieurs fois, par exemple un tiers à la commande, un tiers à la validation de la maquette et le solde à la mise en ligne. Aucun poste n’apparaît en cours de route : ce qui n’est pas dans le devis fait l’objet d’un avenant chiffré à l’avance.',
  },
  {
    id: 'contenus',
    question: 'Dois-je fournir les textes et les photos ?',
    answer:
      'Vous connaissez votre métier mieux que quiconque : la matière vient de vous. En revanche, vous n’êtes pas seul face à la page blanche — nous structurons les contenus, proposons des formulations et vous indiquons précisément ce qui manque. Si vous n’avez pas de photographies exploitables, nous en parlons dès le cadrage.',
  },
  {
    id: 'autonomie',
    question: 'Pourrai-je modifier mon site moi-même ensuite ?',
    answer:
      'Oui. Les zones destinées à évoluer — textes, actualités, tarifs, réalisations — sont identifiées pendant la conception et rendues modifiables sans compétence technique. Une prise en main en visioconférence et une documentation écrite sont livrées avec le site.',
  },
  {
    id: 'referencement',
    question: 'Le référencement est-il inclus ?',
    answer:
      'Le référencement technique est inclus par défaut : structure des titres, vitesse, balises, données structurées, sitemap et indexation. C’est le socle sans lequel aucune stratégie de contenu ne fonctionne. Le référencement éditorial dans la durée — production d’articles, netlinking, suivi de positions — est un accompagnement distinct, à définir ensemble.',
  },
  {
    id: 'hebergement',
    question: 'Qui gère le nom de domaine et l’hébergement ?',
    answer:
      'Les comptes sont créés à votre nom et vous en restez propriétaire, ce qui vous garantit de pouvoir partir à tout moment. Nous nous occupons de la configuration technique, de la mise en ligne et du certificat de sécurité. Le nom de domaine est inclus dans la formule Essentiel, à 230 €. Les éventuels frais d’hébergement sont facturés par le prestataire, directement à vous, en toute transparence.',
  },
  {
    id: 'refonte',
    question: 'Je possède déjà un site : faut-il tout refaire ?',
    answer:
      'Pas nécessairement. La première étape est un audit : si la base technique est saine, une remise à niveau ciblée suffit parfois. Si une refonte s’impose, les pages qui apportent déjà du trafic sont inventoriées et protégées par un plan de redirections écrit avant le début des travaux.',
  },
  {
    id: 'automatisation',
    question: 'Quelles tâches peut-on automatiser, et avec quels outils ?',
    answer:
      'Toute tâche répétitive qui suit une règle : copier les demandes du site dans un CRM, relancer un devis resté sans réponse, classer les factures reçues par e-mail, générer un document, prévenir une équipe. Selon vos logiciels et vos contraintes de données, nous utilisons n8n, Make, Power Automate ou Zapier, avec des étapes d’IA pour trier, résumer ou rédiger quand c’est utile.',
  },
  {
    id: 'agents',
    question: 'Qu’est-ce qu’un agent IA peut faire pour mon entreprise ?',
    answer:
      'Répondre aux questions fréquentes de vos clients sur votre site ou WhatsApp, qualifier une demande de devis, prendre un rendez-vous, préparer un dossier ou rechercher une information dans vos documents. Ses limites sont écrites à l’avance : ce qu’il peut dire, ce qu’il doit refuser, et le moment où il vous passe la main.',
  },
  {
    id: 'geo',
    question: 'Qu’est-ce que le GEO, et en quoi diffère-t-il du SEO ?',
    answer:
      'Le SEO vise les résultats de Google. Le GEO (Generative Engine Optimization) vise les réponses rédigées par les IA comme ChatGPT, Perplexity, Gemini ou les aperçus IA de Google. Les deux reposent sur un site rapide et bien structuré ; le GEO ajoute des contenus clairs, précis et faciles à citer, et des informations cohérentes partout où votre entreprise apparaît en ligne.',
  },
  {
    id: 'application',
    question: 'Faut-il une application mobile, ou un site suffit-il ?',
    answer:
      'Un site bien conçu suffit souvent. Une application se justifie quand vos clients reviennent souvent faire le même geste — réserver, commander, suivre une commande, cumuler des points — ou quand vous avez besoin des notifications, de l’appareil photo ou d’un usage hors connexion. Nous tranchons cette question ensemble au cadrage, avant tout devis.',
  },
  {
    id: 'apres',
    question: 'Que se passe-t-il après la mise en ligne ?',
    answer:
      'Le site vous appartient et reste utilisable sans nous. L’offre Professionnel inclut un mois d’accompagnement pour les ajustements qui apparaissent une fois le site en usage réel. Au-delà, les évolutions sont réalisées à la demande, chiffrées à l’avance, sans abonnement imposé.',
  },
];

/** Les cinq questions qui lèvent le plus de freins, pour la page d’accueil. */
const essentialIds = ['paiement', 'delais', 'contenus', 'autonomie', 'apres'];
export const essentialFaq: readonly FaqItem[] = essentialIds
  .map((id) => faq.find((item) => item.id === id))
  .filter((item): item is FaqItem => Boolean(item));
