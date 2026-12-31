'use client';

import { useId, useState } from 'react';

import { site } from '@/data/site';
import {
  budgetOptions,
  projectTypes,
  validateQuote,
  type FieldErrors,
  type QuotePayload,
} from '@/lib/quote';

import fields from './FormFields.module.css';
import { ArrowRight, Check, WhatsApp } from './Icons';
import styles from './QuoteForm.module.css';

type Status = 'idle' | 'sending' | 'sent' | 'error';

type Props = {
  /** Type de projet présélectionné (depuis une page de prestation). */
  initialType?: string;
};

/** Devis express : un écran, quatre informations, trente secondes. */
export function QuoteForm({ initialType = '' }: Props) {
  const uid = useId();
  const [data, setData] = useState<QuotePayload>({
    projectType: projectTypes.some((type) => type.value === initialType) ? initialType : '',
    budget: '',
    name: '',
    email: '',
    phone: '',
    message: '',
    consent: true,
    website: '',
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const set = <K extends keyof QuotePayload>(key: K, value: QuotePayload[K]) => {
    setData((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => {
      const next = { ...previous };
      delete next[key];
      if (key === 'email' || key === 'phone') delete next.contact;
      return next;
    });
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validateQuote(data);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      const first = event.currentTarget.querySelector<HTMLElement>('[aria-invalid="true"]');
      const target = first?.matches('input, textarea') ? first : first?.querySelector('input');
      target?.focus();
      return;
    }

    setStatus('sending');
    setServerMessage('');

    try {
      const response = await fetch('/api/devis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result: { ok?: boolean; message?: string; errors?: FieldErrors } =
        await response.json();

      if (response.ok && result.ok) {
        setStatus('sent');
        setServerMessage(result.message ?? 'Merci ! Votre demande est bien arrivée.');
        return;
      }

      setStatus('error');
      setServerMessage(result.message ?? 'La demande n’a pas pu être envoyée. Réessayez.');
      if (result.errors) setErrors(result.errors);
    } catch {
      setStatus('error');
      setServerMessage(
        'Connexion impossible. Réessayez, ou écrivez-nous directement sur WhatsApp.',
      );
    }
  };

  if (status === 'sent') {
    return (
      <div className={fields.done} role="status">
        <span className={fields.doneIcon} aria-hidden="true">
          <Check width={22} height={22} />
        </span>
        <h2 className={`h3 ${fields.doneTitle}`}>Demande envoyée</h2>
        <p className={fields.doneText}>{serverMessage}</p>
      </div>
    );
  }

  const contactError = errors.contact;

  return (
    <form className={`${fields.panel} ${styles.form}`} onSubmit={submit} noValidate>
      <div className={fields.honeypot} aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Ne pas remplir</label>
        <input
          id={`${uid}-website`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={data.website}
          onChange={(event) => set('website', event.target.value)}
        />
      </div>

      <fieldset className={styles.group}>
        <legend className={styles.legend}>
          <span className={styles.step}>1</span> Votre projet
        </legend>
        <div
          className={styles.chips}
          role="radiogroup"
          aria-label="Type de projet"
          aria-invalid={errors.projectType ? true : undefined}
        >
          {projectTypes.map((type) => (
            <label key={type.value} className={styles.chip}>
              <input
                type="radio"
                name="projectType"
                value={type.value}
                checked={data.projectType === type.value}
                onChange={() => set('projectType', type.value)}
              />
              {type.label}
            </label>
          ))}
        </div>
        {errors.projectType ? (
          <p className={fields.error} role="alert">
            {errors.projectType}
          </p>
        ) : null}
      </fieldset>

      <fieldset className={styles.group}>
        <legend className={styles.legend}>
          <span className={styles.step}>2</span> Budget{' '}
          <span className={styles.optional}>facultatif</span>
        </legend>
        <div className={styles.chips}>
          {budgetOptions.map((option) => (
            <label key={option.value} className={`${styles.chip} ${styles.chipSmall}`}>
              <input
                type="radio"
                name="budget"
                value={option.value}
                checked={data.budget === option.value}
                onChange={() => set('budget', option.value)}
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className={styles.group}>
        <legend className={styles.legend}>
          <span className={styles.step}>3</span> Vos coordonnées{' '}
          <span className={styles.optional}>e-mail ou téléphone, au choix</span>
        </legend>
        <div className={styles.row}>
          <div className={fields.field}>
            <label className={fields.label} htmlFor={`${uid}-name`}>
              Nom
            </label>
            <input
              id={`${uid}-name`}
              className={fields.input}
              type="text"
              autoComplete="name"
              value={data.name}
              onChange={(event) => set('name', event.target.value)}
              aria-invalid={errors.name ? true : undefined}
            />
            {errors.name ? <p className={fields.error}>{errors.name}</p> : null}
          </div>
          <div className={fields.field}>
            <label className={fields.label} htmlFor={`${uid}-email`}>
              E-mail
            </label>
            <input
              id={`${uid}-email`}
              className={fields.input}
              type="email"
              autoComplete="email"
              inputMode="email"
              value={data.email}
              onChange={(event) => set('email', event.target.value)}
              aria-invalid={errors.email || contactError ? true : undefined}
            />
            {errors.email ? <p className={fields.error}>{errors.email}</p> : null}
          </div>
          <div className={fields.field}>
            <label className={fields.label} htmlFor={`${uid}-phone`}>
              Téléphone
            </label>
            <input
              id={`${uid}-phone`}
              className={fields.input}
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              value={data.phone}
              onChange={(event) => set('phone', event.target.value)}
              aria-invalid={errors.phone || contactError ? true : undefined}
            />
            {errors.phone ? <p className={fields.error}>{errors.phone}</p> : null}
          </div>
        </div>
        {contactError ? (
          <p className={fields.error} role="alert">
            {contactError}
          </p>
        ) : null}

        <div className={fields.full}>
          <label className={fields.label} htmlFor={`${uid}-message`}>
            Un mot sur votre projet <span className={fields.hint}>Facultatif</span>
          </label>
          <textarea
            id={`${uid}-message`}
            className={`${fields.textarea} ${styles.message}`}
            rows={3}
            value={data.message}
            onChange={(event) => set('message', event.target.value)}
            placeholder="Ex. : un site pour mon restaurant avec la réservation en ligne."
          />
        </div>
      </fieldset>

      {status === 'error' && serverMessage ? (
        <p className={fields.serverError} role="alert">
          {serverMessage}
        </p>
      ) : null}

      <div className={styles.footer}>
        <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Envoi…' : 'Recevoir mon devis gratuit'}
          <ArrowRight />
        </button>
        <a
          href={site.contact.whatsappHref}
          className="btn btn--whatsapp"
          target="_blank"
          rel="noreferrer noopener"
        >
          <WhatsApp width={22} height={22} />
          Ou sur WhatsApp
        </a>
      </div>

      <p className={styles.legal}>
        Gratuit et sans engagement. Vos coordonnées servent uniquement à vous répondre.
      </p>
    </form>
  );
}
