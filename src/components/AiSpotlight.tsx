import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight } from './Icons';
import { Reveal } from './Reveal';
import styles from './AiSpotlight.module.css';

const examples = [
  {
    tag: 'n8n · Make',
    title: 'Demande de devis → CRM',
    text: 'Un formulaire rempli sur votre site arrive dans votre CRM, résumé par l’IA, et vous êtes prévenu sur votre téléphone.',
  },
  {
    tag: 'Power Automate',
    title: 'Factures et e-mails triés',
    text: 'Les pièces jointes reçues sont lues, classées et saisies dans votre tableur ou votre logiciel de gestion.',
  },
  {
    tag: 'Agent IA',
    title: 'Un assistant pour vos clients',
    text: 'Sur votre site ou WhatsApp, il répond aux questions fréquentes, prend rendez-vous et vous transmet les demandes sérieuses.',
  },
] as const;

const tools = ['n8n', 'Make', 'Power Automate', 'Zapier', 'OpenAI', 'Anthropic', 'Mistral'];

/** Mise en avant des offres d'automatisation, d'agents IA et de GEO. */
export function AiSpotlight() {
  return (
    <section className={`section section--dark ${styles.section}`} aria-labelledby="ia-titre">
      <div className="container">
        <div className={styles.top}>
          <Reveal className={styles.copy}>
            <p className="eyebrow">Automatisation & agents IA</p>
            <h2 id="ia-titre" className={`h2 ${styles.title}`}>
              Vos outils travaillent ensemble.{' '}
              <span className="accent-serif">Vos tâches répétitives disparaissent.</span>
            </h2>
            <p className={`lead ${styles.lead}`}>
              Au-delà du site, CodeAndGo relie vos logiciels entre eux et confie à l’IA ce qui
              vous fait perdre du temps chaque semaine, avec des règles claires et un humain qui
              garde la main.
            </p>
            <div className={styles.actions}>
              <Link href="/services/automatisation-ia" className="btn btn--primary">
                Automatiser mon activité
                <ArrowRight />
              </Link>
              <Link href="/services/agents-ia" className="btn btn--ghost">
                Découvrir les agents IA
              </Link>
            </div>
          </Reveal>

          <Reveal className={`photo ${styles.photo}`} delay={120}>
            <Image
              src="/images/automatisation.webp"
              alt="Un écran affiche un scénario d’automatisation fait de blocs reliés entre eux."
              width={1600}
              height={1062}
              sizes="(min-width: 1000px) 520px, 100vw"
            />
          </Reveal>
        </div>

        <ol className={styles.examples}>
          {examples.map((example, index) => (
            <Reveal as="li" key={example.title} className={styles.example} delay={index * 90}>
              <span className={styles.exampleTag}>{example.tag}</span>
              <h3 className="h4">{example.title}</h3>
              <p className={styles.exampleText}>{example.text}</p>
            </Reveal>
          ))}
        </ol>

        <div className={styles.bottom}>
          <Reveal className={styles.tools}>
            <p className={styles.toolsLabel}>Outils maîtrisés</p>
            <ul className={styles.toolList}>
              {tools.map((tool) => (
                <li key={tool} className={styles.tool}>
                  {tool}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className={styles.geo} delay={100}>
            <p className={styles.geoLabel}>SEO & GEO</p>
            <p className={styles.geoText}>
              Être trouvé sur Google, et <strong>cité par ChatGPT, Perplexity et Gemini</strong>.
            </p>
            <Link href="/services/seo-geo" className={styles.geoLink}>
              Comprendre le GEO
              <ArrowRight width={14} height={14} />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
