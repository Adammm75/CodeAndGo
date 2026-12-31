'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { site } from '@/data/site';

import { ArrowRight, Phone, WhatsApp } from './Icons';
import styles from './MobileBar.module.css';

/**
 * Barre d'action du téléphone : appeler, WhatsApp, devis. Elle arrive une fois
 * le premier écran passé, et s'efface là où un formulaire est déjà ouvert.
 */
export function MobileBar() {
  const pathname = usePathname();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  if (pathname === '/devis' || pathname === '/contact') return null;

  return (
    <div className={`${styles.bar} ${shown ? styles.shown : ''}`} inert={!shown}>
      <a href={site.contact.phoneHref} className={styles.round} aria-label="Appeler CodeAndGo">
        <Phone width={20} height={20} />
      </a>
      <a
        href={site.contact.whatsappHref}
        className={`${styles.round} ${styles.whatsapp}`}
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Discuter sur WhatsApp (nouvel onglet)"
      >
        <WhatsApp width={28} height={28} />
      </a>
      <Link href="/devis" className={styles.cta}>
        Devis gratuit
        <ArrowRight />
      </Link>
    </div>
  );
}
