import styles from './ToolLogo.module.css';

/** Outils connus du public : nom affiché et, s'il existe, son logo dans `/outils.svg`. */
export const toolNames = {
  n8n: 'n8n',
  make: 'Make',
  zapier: 'Zapier',
  powerautomate: 'Power Automate',
  gmail: 'Gmail',
  sheets: 'Google Sheets',
  agenda: 'Google Agenda',
  hubspot: 'HubSpot',
  notion: 'Notion',
  airtable: 'Airtable',
  stripe: 'Stripe',
  paypal: 'PayPal',
  applepay: 'Apple Pay',
  shopify: 'Shopify',
  whatsapp: 'WhatsApp',
  instagram: 'Instagram',
  maps: 'Google Maps',
  google: 'Google',
  appstore: 'App Store',
  play: 'Google Play',
  chatgpt: 'ChatGPT',
  claude: 'Claude',
  mistral: 'Mistral',
  perplexity: 'Perplexity',
  gemini: 'Gemini',
  messenger: 'Messenger',
  visa: 'Visa',
} as const;

export type Tool = keyof typeof toolNames;

/** Pas de logo libre de droits : on affiche le nom seul. */
const nameOnly: readonly Tool[] = ['powerautomate', 'chatgpt'];

/** Étiquette blanche : logo et nom d'un outil. */
export function ToolLogo({ tool, className = '' }: { tool: Tool; className?: string }) {
  return (
    <span className={`${styles.tool} ${className}`}>
      {nameOnly.includes(tool) ? null : (
        <svg width="20" height="20" aria-hidden="true" focusable="false">
          <use href={`/outils.svg#${tool}`} />
        </svg>
      )}
      <span>{toolNames[tool]}</span>
    </span>
  );
}
