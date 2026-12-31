'use client';

import { usePathname } from 'next/navigation';

import { site } from '@/data/site';

import { WhatsApp } from './Icons';
import styles from './WhatsAppButton.module.css';

/** Bouton flottant WhatsApp, présent sur toutes les pages sauf celles d'un formulaire. */
export function WhatsAppButton() {
  const pathname = usePathname();
  if (pathname === '/devis' || pathname === '/contact') return null;

  return (
    <a
      href={site.contact.whatsappHref}
      className={styles.button}
      target="_blank"
      rel="noreferrer noopener"
      aria-label="Discuter sur WhatsApp (nouvel onglet)"
    >
      <WhatsApp width={34} height={34} />
      <span className={styles.label}>WhatsApp</span>
    </a>
  );
}
