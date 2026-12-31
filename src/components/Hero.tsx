import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';

import { plans } from '@/data/pricing';
import { getProject } from '@/data/projects';
import { site } from '@/data/site';

import styles from './Hero.module.css';
import { HeroStage, type StageView } from './HeroStage';
import { ArrowRight } from './Icons';
import { ServiceScene } from './ServiceScene';
import { SplitTitle } from './SplitTitle';

const delay = (ms: number) => ({ '--enter-delay': `${ms}ms` }) as CSSProperties;

const siteCode = `<Site metier="auto-école" ville="Montigny">
  <Titre>Votre permis à Montigny.</Titre>

  <Formules>
    <Permis type="B manuelle" />
    <Permis type="B automatique" />
    <Conduite accompagnee des="15 ans" />
    <CodeDeLaRoute enLigne />
  </Formules>

  <Bouton vers="/inscription">
    S’inscrire en ligne
  </Bouton>
  <Paiement enPlusieursFois />
</Site>`;

const appCode = `const app = creerApplication({
  plateformes: ['iOS', 'Android'],
  ecrans: [Reserver, MesRendezVous],
});

app.quand('créneau choisi', async (rdv) => {
  await agenda.ajouter(rdv);
  await paiement.acompte(rdv);
  await notifier(rdv.client, 'C’est réservé');
});

app.publier([
  'App Store',
  'Google Play',
]);`;

const aiCode = `quand('nouvel e-mail', async (message) => {
  const demande = await ia.comprendre(message);

  if (demande.type === 'devis') {
    await crm.ajouter(demande);
    await agenda.proposer(demande.contact);
  }

  // Vous gardez la main
  const reponse = await ia.rediger(demande);
  await valider(reponse);

  await envoyer(reponse);
});`;

export function Hero() {
  const b2d = getProject('b2d-conduite');

  const views: StageView[] = [
    {
      id: 'site',
      label: 'Un site',
      code: siteCode,
      result: b2d ? (
        <>
          <Image
            src={b2d.image}
            alt=""
            width={1600}
            height={1000}
            priority
            className={styles.shot}
            sizes="(min-width: 1120px) 70vw, (min-width: 760px) 95vw, 1px"
          />
          {b2d.mobile ? (
            <Image
              src={b2d.mobile}
              alt=""
              width={560}
              height={3015}
              priority
              className={styles.shotMobile}
              sizes="(min-width: 760px) 1px, 95vw"
            />
          ) : null}
        </>
      ) : null,
    },
    {
      id: 'app',
      label: 'Une app',
      code: appCode,
      result: <ServiceScene slug="applications-mobiles" bare className={styles.scene} />,
    },
    {
      id: 'ia',
      label: 'Une IA',
      code: aiCode,
      result: <ServiceScene slug="automatisation-ia" bare className={styles.scene} />,
    },
  ];

  return (
    <section
      className={`section--night ${styles.hero}`}
      aria-labelledby="hero-title"
      data-hero
      data-view="site"
    >
      <div className={`container ${styles.top}`}>
        <SplitTitle as="h1" now id="hero-title" className={`display ${styles.title}`}>
          <span className={styles.site}>Votre site,</span>{' '}
          <span className={styles.app}>votre app,</span>{' '}
          <span className={styles.ia}>votre IA.</span>
        </SplitTitle>

        <div className={styles.side}>
          <p className={`enter ${styles.intro}`} style={delay(240)}>
            Pour les indépendants, les commerces et les PME. Dès{' '}
            {(plans[0]?.priceFrom ?? '230 €').replace(' ', '\u00a0')}.
          </p>
          <div className={`enter ${styles.actions}`} style={delay(320)}>
            <Link href="/devis" className="btn btn--primary">
              Devis gratuit en 30&nbsp;s
              <ArrowRight />
            </Link>
            <a href={site.contact.phoneHref} className={styles.call}>
              {site.contact.phone.replace(/ /g, '\u00a0')}
            </a>
          </div>
        </div>
      </div>

      <div className={`enter ${styles.stage}`} style={delay(160)}>
        <HeroStage views={views} />
      </div>
    </section>
  );
}
