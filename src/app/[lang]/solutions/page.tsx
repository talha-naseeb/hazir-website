import type { Metadata } from 'next';
import Link from 'next/link';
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
    title: pages.solutions.metaTitle,
    description: pages.solutions.metaDesc,
  };
}

export default async function SolutionsPage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const pages = getPagesDictionary(lang);
  const sol = pages.solutions;

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="kicker">{sol.kicker}</p>
          <h1>{sol.title}</h1>
          <p className="lede">{sol.sub}</p>
          <div className="hero-cta">
            <Link className="btn btn-gold btn-lg" href={`/${lang}/demo`}>
              {pages.common.bookDemo}
            </Link>
            <Link className="btn btn-ghost btn-lg" href={`/${lang}/features`}>
              {pages.footer.links.overview}
            </Link>
          </div>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div className="grid-2">
            {sol.cards.map((card) => (
              <article className="card" key={card.title}>
                <span className="card-badge">{card.badge}</span>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                <ul className="check-list">
                  {card.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner pages={pages} lang={lang} />
    </>
  );
}
