import { memo } from 'react';

import styles from './CodeBlock.module.css';

/** Commentaires, chaînes, balises, mots-clés, attributs et fonctions. */
const TOKENS =
  /(\/\/.*$)|('[^']*'|"[^"]*")|(<\/?[A-Z]\w*|\/?>)|\b(const|await|async|if)\b|(\w+(?==))|(\w+(?=\())/g;

const kinds = [styles.comment, styles.string, styles.tag, styles.keyword, styles.attr, styles.fn];

function colorize(line: string) {
  const parts = [];
  let last = 0;
  for (const match of line.matchAll(TOKENS)) {
    if (match.index > last) parts.push(line.slice(last, match.index));
    const kind = match.slice(1).findIndex((group) => group !== undefined);
    parts.push(
      <span key={match.index} className={kinds[kind]}>
        {match[0]}
      </span>,
    );
    last = match.index + match[0].length;
  }
  parts.push(line.slice(last));
  return parts;
}

/** Extrait de code numéroté et coloré aux teintes du logo. Décoratif. */
export const CodeBlock = memo(function CodeBlock({ code }: { code: string }) {
  return (
    <pre className={styles.code}>
      {code.split('\n').map((line, index) => (
        <span key={index} className={styles.line}>
          {colorize(line)}
          {'\n'}
        </span>
      ))}
    </pre>
  );
});
