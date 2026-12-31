import type { CSSProperties } from 'react';

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/**
 * Nombre dont chaque chiffre roule jusqu'à sa valeur à l'entrée dans l'écran,
 * puis à chaque changement. Le texte réel reste lu par les lecteurs d'écran.
 */
export function RollingNumber({ value, className = '' }: { value: string; className?: string }) {
  let order = 0;
  return (
    <span className={`roll ${className}`}>
      <span className="sr-only">{value}</span>
      <span className="roll-in" aria-hidden="true">
        {value.split('').map((char, index) =>
          /\d/.test(char) ? (
            <span className="roll-col" key={index}>
              <span
                className="roll-digits"
                style={{ '--d': Number(char), '--i': order++ } as CSSProperties}
              >
                {DIGITS.map((digit) => (
                  <span key={digit}>{digit}</span>
                ))}
              </span>
            </span>
          ) : (
            <span key={index}>{/\s/.test(char) ? '\u00a0' : char}</span>
          ),
        )}
      </span>
    </span>
  );
}
