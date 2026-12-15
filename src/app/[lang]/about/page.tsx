import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPagesDictionary, isLocale, type Locale } from '@/i18n/get-dictionary';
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
    title: pages.about.metaTitle,
    description: pages.about.metaDesc,
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const pages = getPagesDictionary(lang);
  const ab = pages.about;

  return (
    <>
      <section className="page-hero">
        <div className="wrap page-hero-grid">
          <div>
            <p className="kicker">{ab.kicker}</p>
            <h1>{ab.title}</h1>
            <p className="lede">{ab.sub}</p>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div className="brand-lockup-card">
              <img
                src="/brand/shiftly-logo-full.png"
                alt="Shiftly — Smart Attendance"
                className="brand-lockup-img"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div className="grid-3">
            {ab.values.map((val) => (
              <article className="card" key={val.title}>
                <h3>{val.title}</h3>
                <p>{val.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner pages={pages} lang={lang} />
    </>
  );
}
