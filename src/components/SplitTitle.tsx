import {
  Children,
  cloneElement,
  isValidElement,
  type CSSProperties,
  type ElementType,
  type ReactElement,
  type ReactNode,
} from 'react';

type Props = {
  children: ReactNode;
  as?: ElementType;
  id?: string;
  className?: string;
  /** Joue l'animation dès l'affichage (titre de page) au lieu d'attendre le défilement. */
  now?: boolean;
};

/** Découpe le texte en mots masqués, en conservant les balises imbriquées. */
function split(node: ReactNode, counter: { i: number }): ReactNode {
  // « Une question{nbsp}? » arrive en plusieurs morceaux : on les recolle.
  const parts: ReactNode[] = [];
  Children.forEach(node, (child) => {
    const last = parts.length - 1;
    const isText = typeof child === 'string' || typeof child === 'number';
    if (isText && typeof parts[last] === 'string') parts[last] = `${parts[last]}${child}`;
    else parts.push(isText ? String(child) : child);
  });

  return Children.map(parts, (child) => {
    if (typeof child === 'string') {
      // Les espaces insécables restent dans le mot : « lancer ? » ne se coupe pas.
      return child.split(/([ \n\t]+)/).map((part, index) => {
        if (part === '') return null;
        if (/^[ \n\t]+$/.test(part)) return ' ';
        return (
          <span className="sw" key={index}>
            <span style={{ '--i': counter.i++ } as CSSProperties}>{part}</span>
          </span>
        );
      });
    }
    if (isValidElement(child)) {
      const element = child as ReactElement<{ children?: ReactNode }>;
      if (element.type === 'br' || element.props.children == null) return element;
      return cloneElement(element, undefined, split(element.props.children, counter));
    }
    return child;
  });
}

/**
 * Titre qui s'écrit mot par mot. Le découpage est fait au rendu, côté serveur :
 * sans JavaScript, ou avec « réduire les animations », le titre est simplement là.
 */
export function SplitTitle({ children, as: Tag = 'h2', id, className = '', now = false }: Props) {
  return (
    <Tag id={id} className={`split ${now ? 'split--now' : 'split--view'} ${className}`}>
      {split(children, { i: 0 })}
    </Tag>
  );
}
