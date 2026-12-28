import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  getDictionary,
  getPagesDictionary,
  isLocale,
  type Locale,
} from '@/i18n/get-dictionary';
import Features from '@/components/Features';
import MobileShowcase from '@/components/MobileShowcase';
import HowItWorks from '@/components/HowItWorks';
import CtaBanner from '@/components/CtaBanner';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const pages = getPagesDictionary(lang);
  return {
    title: pages.featuresIndex.metaTitle,
    description: pages.featuresIndex.metaDesc,
  };
}

export default async function FeaturesPage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const pages = getPagesDictionary(lang);
  const fi = pages.featuresIndex;

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="kicker">{fi.kicker}</p>
          <h1>{fi.title}</h1>
          <p className="lede">{fi.sub}</p>
          <div className="hero-cta">
            <Link className="btn btn-gold btn-lg" href={`/${lang}/demo`}>
              {pages.common.bookDemo}
            </Link>
            <Link className="btn btn-ghost btn-lg" href={`/${lang}/compare`}>
              {pages.common.compareApps}
            </Link>
          </div>
        </div>
      </section>

      <section className="section sand">
        <div className="wrap">
          <h2>{fi.dualTitle}</h2>
          <div className="grid-2" style={{ marginTop: 24 }}>
            <article className="card">
              <span className="card-badge">{fi.adminCard.badge}</span>
              <h3>{fi.adminCard.title}</h3>
              <ul className="check-list">
                {fi.adminCard.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </article>
            <article className="card">
              <span className="card-badge">{fi.mobileCard.badge}</span>
              <h3>{fi.mobileCard.title}</h3>
              <ul className="check-list">
                {fi.mobileCard.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <Features dict={dict} pages={pages} lang={lang} hideHeading />
      <MobileShowcase lang={lang} />
      <HowItWorks dict={dict} />
      <CtaBanner pages={pages} lang={lang} />
    </>
  );
}
