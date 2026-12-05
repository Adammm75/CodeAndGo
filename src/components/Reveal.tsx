import type { CSSProperties, ElementType, ReactNode } from 'react';

type Props = {
  children: ReactNode;
  /** Conservé pour compatibilité : le contenu s'affiche sans animation. */
  from?: 'bottom' | 'left' | 'right' | 'scale';
  /** Conservé pour compatibilité : ignoré. */
  delay?: number;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
};

/**
 * Ancien bloc « révélé au scroll ». Le site n'anime plus l'apparition du
 * contenu : ce composant rend simplement l'élément demandé, pour ne pas avoir
 * à réécrire chaque page qui l'utilise.
 */
export function Reveal({ children, as: Tag = 'div', className, style }: Props) {
  return (
    <Tag className={className} style={style}>
      {children}
    </Tag>
  );
}
