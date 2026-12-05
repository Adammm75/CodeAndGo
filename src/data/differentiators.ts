export type Differentiator = {
  readonly index: string;
  readonly title: string;
  readonly text: string;
};

export const differentiators: readonly Differentiator[] = [
  {
    index: '01',
    title: 'Design sur mesure',
    text: 'Aucun gabarit acheté, aucune mise en page recyclée d’un projet à l’autre. Votre site ressemble à votre activité, pas au thème du mois.',
  },
  {
    index: '02',
    title: 'Mobile-first',
    text: 'La majorité de vos visiteurs arrive sur téléphone. La version mobile est donc conçue en premier, pas repliée à la fin du projet.',
  },
  {
    index: '03',
    title: 'Performance & SEO',
    text: 'Vitesse, structure sémantique et indexation sont traitées pendant la construction. Un site lent perd ses visiteurs avant même d’avoir convaincu.',
  },
  {
    index: '04',
    title: 'Autonomie',
    text: 'Vous pouvez mettre à jour vos contenus sans dépendre d’un développeur. Les zones modifiables sont prévues dès la conception.',
  },
  {
    index: '05',
    title: 'Accompagnement humain',
    text: 'Un interlocuteur unique, du premier échange à la mise en ligne. Les décisions sont expliquées, les étapes visibles, les délais annoncés.',
  },
];
