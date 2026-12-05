import { faq } from '@/data/faq';
import { plans } from '@/data/pricing';
import { projects } from '@/data/projects';
import { services } from '@/data/services';
import { site, siteUrl } from '@/data/site';

/* Résumé du site au format llms.txt, lu par les assistants IA (GEO).
   Généré à partir des mêmes données que les pages : il ne peut pas diverger. */
export const dynamic = 'force-static';

export function GET() {
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `Fondateur : ${site.founder.name}, ${site.founder.role}. Zone : ${site.contact.area}.`,
    `Contact : ${site.contact.phone} (téléphone et WhatsApp), ${site.contact.email}.`,
    '',
    '## Prestations',
    '',
    ...services.map(
      (service) =>
        `- [${service.title}](${siteUrl}/services/${service.slug}) : ${service.promise}${
          service.tools ? ` Outils : ${service.tools.join(', ')}.` : ''
        }`,
    ),
    '',
    '## Tarifs',
    '',
    ...plans.map(
      (plan) =>
        `- ${plan.name} : ${plan.priceFrom ? `à partir de ${plan.priceFrom}` : 'sur devis'}. ${plan.audience}`,
    ),
    `- Détail : ${siteUrl}/tarifs`,
    '',
    '## Réalisations',
    '',
    ...projects.map((project) => `- [${project.title}](${siteUrl}/realisations/${project.slug}) : ${project.summary}`),
    '',
    '## Questions fréquentes',
    '',
    ...faq.map((item) => `- ${item.question} ${item.answer}`),
    '',
    `Devis gratuit : ${siteUrl}/devis`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
