import Image from 'next/image';
import type { ReactNode } from 'react';

import { getProject, displayHost } from '@/data/projects';

import { Browser } from './Mockups';
import { BookingScene, ChatScene, FlowScene, SearchScene } from './Scenes';
import styles from './ServiceScene.module.css';
import { ToolLogo, type Tool } from './ToolLogo';

/** Un vrai site livré, dans son navigateur. */
function Site({ slug }: { slug: string }) {
  const project = getProject(slug);
  if (!project) return null;
  return (
    <Browser host={displayHost(project)} className={styles.browser}>
      <Image
        src={project.image}
        alt=""
        width={1600}
        height={1000}
        sizes="(min-width: 1000px) 480px, 80vw"
      />
    </Browser>
  );
}

type Scene = {
  readonly inputs: readonly Tool[];
  readonly outputs: readonly Tool[];
  readonly core: ReactNode;
  readonly shape: 'wide' | 'phone' | 'list';
};

/** Au centre, ce que l'on construit ; autour, les outils que l'on y branche. */
const scenes: Record<string, Scene> = {
  'sites-web': {
    inputs: ['google', 'maps', 'instagram'],
    outputs: ['whatsapp', 'agenda', 'gmail'],
    core: <Site slug="b2d-conduite" />,
    shape: 'wide',
  },
  'e-commerce': {
    inputs: ['shopify', 'instagram', 'google'],
    outputs: ['stripe', 'paypal', 'applepay'],
    core: <Site slug="baak-cafe" />,
    shape: 'wide',
  },
  'applications-mobiles': {
    inputs: ['agenda', 'stripe', 'maps'],
    outputs: ['appstore', 'play'],
    core: <BookingScene />,
    shape: 'phone',
  },
  'automatisation-ia': {
    inputs: ['n8n', 'make', 'powerautomate'],
    outputs: ['gmail', 'sheets', 'hubspot'],
    core: <FlowScene className={styles.flow} />,
    shape: 'list',
  },
  'agents-ia': {
    inputs: ['whatsapp', 'messenger', 'gmail'],
    outputs: ['chatgpt', 'claude', 'mistral'],
    core: <ChatScene />,
    shape: 'phone',
  },
  'seo-geo': {
    inputs: ['google', 'maps'],
    outputs: ['chatgpt', 'perplexity', 'gemini'],
    core: <SearchScene />,
    shape: 'list',
  },
};

/** Fil d'une étiquette vers le centre, en paysage (1600 × 1000) ou en portrait (800 × 1120). */
function wire(index: number, count: number, side: 'in' | 'out', portrait: boolean): string {
  const ratio = (index + 0.5) / count;
  if (portrait) {
    const x = Math.round(24 + ratio * 752);
    const y = side === 'in' ? 100 : 1020;
    const bend = side === 'in' ? 330 : 790;
    return side === 'in'
      ? `M${x} ${y}C${x} ${bend} 400 ${bend - 60} 400 560`
      : `M400 560C400 ${bend + 60} ${x} ${bend} ${x} ${y}`;
  }
  const y = Math.round(80 + ratio * 840);
  return side === 'in'
    ? `M70 ${y}H190C560 ${y} 440 500 800 500`
    : `M800 500C1160 500 1040 ${y} 1410 ${y}`;
}

type Props = {
  slug: string;
  className?: string;
  /** Sans fond ni arrondi, pour se poser dans un décor existant. */
  bare?: boolean;
};

/**
 * Illustration d'un service : le livrable au centre, relié à ses outils par des
 * fils où circule la lumière. Décorative ; le texte voisin dit la même chose.
 */
export function ServiceScene({ slug, className = '', bare = false }: Props) {
  const scene = scenes[slug];
  if (!scene) return null;

  const wires = (portrait: boolean) => [
    ...scene.inputs.map((tool, i) => ({
      key: tool,
      d: wire(i, scene.inputs.length, 'in', portrait),
      delay: i * 0.45,
      out: false,
    })),
    ...scene.outputs.map((tool, i) => ({
      key: tool,
      d: wire(i, scene.outputs.length, 'out', portrait),
      delay: 1.5 + i * 0.45,
      out: true,
    })),
  ];

  return (
    <div
      data-scene
      className={`on-dark ${styles.scene} ${bare ? styles.bare : ''} ${styles[scene.shape]} ${className}`}
      aria-hidden="true"
    >
      <div className={styles.canvas}>
        {[false, true].map((portrait) => (
          <svg
            key={String(portrait)}
            viewBox={portrait ? '0 0 800 1120' : '0 0 1600 1000'}
            className={`${styles.wires} ${portrait ? styles.portrait : styles.landscape}`}
            preserveAspectRatio={portrait ? 'none' : undefined}
            fill="none"
            focusable="false"
          >
            {wires(portrait).map((item) => (
              <g key={item.key} className={item.out ? styles.out : styles.in}>
                <path d={item.d} className={styles.wire} />
                <path
                  d={item.d}
                  pathLength={1}
                  className={styles.pulse}
                  style={{ animationDelay: `${item.delay}s` }}
                />
              </g>
            ))}
          </svg>
        ))}

        <div className={`${styles.side} ${styles.inputs}`}>
          {scene.inputs.map((tool) => (
            <ToolLogo key={tool} tool={tool} className={styles.tile} />
          ))}
        </div>
        <div className={styles.core}>{scene.core}</div>
        <div className={`${styles.side} ${styles.outputs}`}>
          {scene.outputs.map((tool) => (
            <ToolLogo key={tool} tool={tool} className={styles.tile} />
          ))}
        </div>
      </div>
    </div>
  );
}
