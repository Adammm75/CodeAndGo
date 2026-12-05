import type { CSSProperties, ElementType, ReactNode } from 'react';

type Props = {
  children: ReactNode;
  /** Conservé pour compatibilité : toutes les apparitions montent du bas. */
  from?: 'bottom' | 'left' | 'right' | 'scale';
  /** Retard en millisecondes, pour décaler les éléments d'une même rangée. */
  delay?: number;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
};

/**
 * Bloc qui apparaît en fondu à son entrée dans l'écran. L'observation est
 * faite une seule fois pour toute la page par `RevealObserver`.
 */
export function Reveal({ children, as: Tag = 'div', className, style, delay }: Props) {
  const merged = delay
    ? ({ ...style, '--reveal-delay': `${delay}ms` } as CSSProperties)
    : style;

  return (
    <Tag className={className ? `reveal ${className}` : 'reveal'} style={merged}>
      {children}
    </Tag>
  );
}
