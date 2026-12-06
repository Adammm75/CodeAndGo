/**
 * Schéma partagé du formulaire de devis express.
 * Les mêmes règles servent à la validation côté navigateur et côté serveur :
 * le client ne fait que du confort, le serveur reste la source de vérité.
 *
 * Le formulaire tient sur un écran : un type de projet, un budget facultatif,
 * un nom et un moyen de vous recontacter. Le reste se précise à l'échange.
 */

export const projectTypes = [
  { value: 'site-vitrine', label: 'Site internet' },
  { value: 'e-commerce', label: 'Boutique en ligne' },
  { value: 'application', label: 'Application mobile' },
  { value: 'ia', label: 'Automatisation IA' },
  { value: 'agent-ia', label: 'Agent IA' },
  { value: 'seo', label: 'SEO & GEO' },
  { value: 'autre', label: 'Autre / je ne sais pas' },
] as const;

export const budgetOptions = [
  { value: 'moins-500', label: '< 500 €' },
  { value: '500-1000', label: '500 – 1 000 €' },
  { value: '1000-2500', label: '1 000 – 2 500 €' },
  { value: 'plus-2500', label: '> 2 500 €' },
  { value: 'a-definir', label: 'À définir' },
] as const;

export type QuotePayload = {
  projectType: string;
  budget: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  consent: boolean;
  /** Champ leurre : doit rester vide. */
  website?: string;
};

export type FieldErrors = Partial<Record<keyof QuotePayload | 'contact', string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const phonePattern = /^[+0-9\s().-]{6,25}$/;

function allowed(options: readonly { value: string }[], value: unknown): value is string {
  return typeof value === 'string' && options.some((option) => option.value === value);
}

/** Normalise une entrée inconnue (corps de requête) en payload exploitable. */
export function normalizeQuote(input: unknown): QuotePayload {
  const raw = (typeof input === 'object' && input !== null ? input : {}) as Record<string, unknown>;
  const text = (key: string): string =>
    typeof raw[key] === 'string' ? (raw[key] as string).trim() : '';

  return {
    projectType: text('projectType'),
    budget: text('budget'),
    name: text('name'),
    email: text('email'),
    phone: text('phone'),
    message: text('message'),
    consent: raw.consent === true,
    website: text('website'),
  };
}

export function validateQuote(payload: QuotePayload): FieldErrors {
  const errors: FieldErrors = {};

  if (!allowed(projectTypes, payload.projectType)) {
    errors.projectType = 'Choisissez le type de projet.';
  }
  if (payload.budget && !allowed(budgetOptions, payload.budget)) {
    errors.budget = 'Ce budget n’est pas reconnu.';
  }
  if (payload.name.length < 2) {
    errors.name = 'Indiquez votre nom.';
  } else if (payload.name.length > 80) {
    errors.name = 'Ce nom dépasse 80 caractères.';
  }
  if (!payload.email && !payload.phone) {
    errors.contact = 'Laissez un e-mail ou un téléphone pour que l’on puisse vous répondre.';
  }
  if (payload.email && !emailPattern.test(payload.email)) {
    errors.email = 'Adresse e-mail invalide.';
  }
  if (payload.phone && !phonePattern.test(payload.phone)) {
    errors.phone = 'Numéro non reconnu.';
  }
  if (payload.message.length > 3000) {
    errors.message = 'Le message est limité à 3 000 caractères.';
  }
  if (!payload.consent) {
    errors.consent = 'Votre accord est nécessaire pour traiter la demande.';
  }

  return errors;
}

export function labelOf(
  options: readonly { value: string; label: string }[],
  value: string,
): string {
  return options.find((option) => option.value === value)?.label ?? value;
}
