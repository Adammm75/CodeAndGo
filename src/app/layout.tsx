import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Outfit } from 'next/font/google';
import type { ReactNode } from 'react';

import { Analytics } from '@vercel/analytics/next';

import { AnalyticsBridge } from '@/components/AnalyticsBridge';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { JsonLd } from '@/components/JsonLd';
import { MobileBar } from '@/components/MobileBar';
import { PageTransition } from '@/components/PageTransition';
import { RevealObserver } from '@/components/RevealObserver';
import { ScrollEffects } from '@/components/ScrollEffects';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { site, siteUrl } from '@/data/site';
import { organizationJsonLd } from '@/lib/seo';

import './globals.css';

/* Polices auto-hébergées à la construction : aucune requête vers un tiers à
   l'exécution, et une police système de repli déclarée dans globals.css. */
const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });

/* Titres et nom de marque : Outfit, la géométrique la plus proche du « CG » du logo. */
const outfit = Outfit({ subsets: ['latin'], display: 'swap', variable: '--font-outfit' });

/* Réservée aux extraits de code. */
const mono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  weight: ['500'],
  variable: '--font-jetbrains',
  preload: false,
});

/* Pose la classe `js` avant le premier rendu pour préparer les apparitions.
   Si le script principal ne se charge pas, la classe est retirée au bout de
   2,5 s : le contenu ne reste jamais masqué. */
const revealBootstrap =
  "document.documentElement.classList.add('js');setTimeout(function(){if(!window.__revealReady)document.documentElement.classList.remove('js')},2500);";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name} — ${site.promise}`, template: `%s — ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.founder.name }],
  creator: site.founder.name,
  publisher: site.name,
  keywords: [
    'agence web',
    'création site internet',
    'développeur web freelance',
    'refonte de site',
    'référencement SEO',
    'GEO',
    'e-commerce',
    'application mobile',
    'automatisation IA',
    'n8n',
    'Make',
    'Power Automate',
    'agent IA',
    'France',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: siteUrl,
    siteName: site.name,
    title: `${site.name} — ${site.promise}`,
    description: site.description,
    images: [
      { url: site.brand.ogImage, width: 1200, height: 630, alt: `${site.name} — ${site.tagline}` },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} — ${site.promise}`,
    description: site.description,
    images: [site.brand.ogImage],
  },
  /* Le favicon etait le logo d'origine : 1,3 Mo telecharges par chaque
     navigateur a la premiere visite, pour une icone de 16 px. */
  icons: {
    icon: [
      // « ?v= » : à augmenter à chaque changement d'icône, sinon les navigateurs
      // continuent d'afficher l'ancienne, gardée en mémoire sous la même adresse.
      { url: '/favicon.ico?v=2', sizes: '16x16 32x32 48x48' },
      { url: '/brand/onglet-32.png', type: 'image/png', sizes: '32x32' },
      { url: '/brand/onglet-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/brand/onglet.svg', type: 'image/svg+xml', sizes: 'any' },
    ],
    apple: [{ url: '/brand/logo-apple.png', sizes: '180x180' }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  formatDetection: { telephone: true, email: true },
};

export const viewport: Viewport = {
  themeColor: '#15152e',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${outfit.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealBootstrap }} />
      </head>
      <body>
        <JsonLd data={organizationJsonLd()} />
        <a href="#contenu" className="skip-link">
          Aller au contenu principal
        </a>

        <Header />

        <main id="contenu" className="page-main">
          {children}
        </main>

        <Footer />
        <WhatsAppButton />
        <MobileBar />
        <PageTransition />
        <ScrollEffects />
        <RevealObserver />
        <AnalyticsBridge />
        <Analytics />
      </body>
    </html>
  );
}
