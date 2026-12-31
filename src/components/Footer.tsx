import Link from 'next/link';
import type { CSSProperties } from 'react';

import { services } from '@/data/services';
import { legalNav, mainNav, site } from '@/data/site';

import { BrandLockup } from './BrandLockup';
import { ArrowUpRight, Mail, Phone, WhatsApp } from './Icons';
import styles from './Footer.module.css';

export function Footer() {
  const year = new Date().getFullYear();
  const socials = site.founder.linkedin
    ? [...site.socials, { label: 'LinkedIn', href: site.founder.linkedin }]
    : site.socials;

  return (
    <footer className={`on-dark ${styles.footer}`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <BrandLockup variant="full" />
          <p className={styles.pitch}>
            Agence web &amp; IA indépendante : sites internet, applications mobiles,
            automatisations, agents IA et référencement SEO &amp; GEO.
          </p>
          <ul className={styles.socials}>
            {socials.map((social) => (
              <li key={social.href}>
                <a
                  href={social.href}
                  className={styles.social}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {social.label}
                  <ArrowUpRight width={13} height={13} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav className={styles.columns} aria-label="Pied de page">
          <div className={styles.column}>
            <h2 className={styles.columnTitle}>Navigation</h2>
            <ul className={styles.links}>
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.link}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/devis" className={styles.link}>
                  Devis
                </Link>
              </li>
            </ul>
          </div>

          <div className={styles.column}>
            <h2 className={styles.columnTitle}>Prestations</h2>
            <ul className={styles.links}>
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className={styles.link}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.column}>
            <h2 className={styles.columnTitle}>Contact</h2>
            <ul className={styles.links}>
              <li>
                <a href={site.contact.phoneHref} className={`${styles.link} ${styles.contact}`}>
                  <Phone width={14} height={14} />
                  {site.contact.phone}
                </a>
              </li>
              <li>
                <a href={site.contact.emailHref} className={`${styles.link} ${styles.contact}`}>
                  <Mail width={14} height={14} />
                  <span>
                    {site.contact.email.split('@')[0]}@<wbr />
                    {site.contact.email.split('@')[1]}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={site.contact.whatsappHref}
                  className={`${styles.link} ${styles.contact}`}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <WhatsApp width={14} height={14} />
                  WhatsApp
                </a>
              </li>
              <li className={styles.area}>{site.contact.area}</li>
            </ul>
          </div>
        </nav>
      </div>

      {/* Le nom en très grand, lettre par lettre. */}
      <p className={`split split--view ${styles.wordmark}`} aria-hidden="true">
        {'CodeAndGo'.split('').map((letter, index) => (
          <span className="sw" key={index}>
            <span style={{ '--i': index } as CSSProperties}>{letter}</span>
          </span>
        ))}
      </p>

      <div className={`container ${styles.bottom}`}>
        <p className={styles.copy}>
          © {year} {site.name} — {site.founder.name}. Tous droits réservés.
        </p>
        <ul className={styles.legal}>
          {legalNav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={styles.legalLink}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
