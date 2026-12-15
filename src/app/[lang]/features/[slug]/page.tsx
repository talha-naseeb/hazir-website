import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  featureSlugs,
  getPagesDictionary,
  isFeatureSlug,
  isLocale,
  locales,
  type Locale,
} from '@/i18n/get-dictionary';
import CtaBanner from '@/components/CtaBanner';
import MobileShowcase from '@/components/MobileShowcase';

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    featureSlugs.map((slug) => ({ lang, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang) || !isFeatureSlug(slug)) return {};
  const pages = getPagesDictionary(lang);
  const mod = pages.featureDetails[slug];
  return {
    title: mod.metaTitle,
    description: mod.metaDesc,
  };
}

export default async function FeatureDetailPage({
  params,
}: {
  params: Promise<{ lang: Locale; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isLocale(lang) || !isFeatureSlug(slug)) notFound();
  const pages = getPagesDictionary(lang);
  const mod = pages.featureDetails[slug];

  return (
    <>
      <section className="page-hero">
        <div className="wrap page-hero-grid">
          <div>
            <Link className="breadcrumb-link" href={`/${lang}/features`}>
              {pages.common.backToFeatures}
            </Link>
            <p className="kicker">{mod.kicker}</p>
            <h1>{mod.title}</h1>
            <p className="lede">{mod.lede}</p>
            <div className="hero-cta">
              <Link className="btn btn-gold btn-lg" href={`/${lang}/demo`}>
                {pages.common.bookDemo}
              </Link>
              <Link className="btn btn-ghost btn-lg" href={`/${lang}/pricing`}>
                {pages.common.viewPricing}
              </Link>
            </div>
          </div>

          {slug === 'attendance' ? (
            <div className="feature-phone-preview">
              <div className="phone-bezel">
                <img
                  src="/screenshots/mobile-attendance-clockin.png"
                  alt={mod.title}
                  width={780}
                  height={1688}
                />
              </div>
            </div>
          ) : slug === 'leave' ? (
            <div className="feature-phone-preview">
              <img
                className="phone-framed-img"
                src="/screenshots/mobile-approvals-dark.png"
                alt={mod.title}
                width={940}
                height={1940}
              />
            </div>
          ) : slug === 'bilingual' ? (
            <div className="feature-phone-preview">
              <img
                className="phone-framed-img"
                src="/screenshots/mobile-dashboard-light.png"
                alt={mod.title}
                width={940}
                height={1940}
              />
            </div>
          ) : (
            <div className="mock" style={{ transform: 'none' }}>
              <div className="mock-head">
                <strong>{mod.mockTitle}</strong>
                <span className="pill">{mod.mockPill}</span>
              </div>
              {mod.mockRows.map((row) => (
                <div className="mock-row" key={row.label}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 13 }}>{row.label}</div>
                    <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>{row.value}</div>
                  </div>
                  <span className="ok">{row.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {slug === 'bilingual' ? <MobileShowcase lang={lang} showCta={false} /> : null}

      <section className="section white">
        <div className="wrap">
          <div className="grid-2">
            {mod.highlights.map((h) => (
              <article className="card" key={h.title}>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section sand">
        <div className="wrap">
          <div className="steps">
            {mod.workflow.map((stepText, idx) => (
              <div className="step" key={stepText}>
                <span className="num">0{idx + 1}</span>
                <p style={{ marginTop: 8, color: 'var(--ice-100)' }}>{stepText}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner pages={pages} lang={lang} />
    </>
  );
}
