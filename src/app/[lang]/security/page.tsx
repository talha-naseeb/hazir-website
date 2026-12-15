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
    title: pages.security.metaTitle,
    description: pages.security.metaDesc,
  };
}

export default async function SecurityPage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const pages = getPagesDictionary(lang);
  const sec = pages.security;

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="kicker">{sec.kicker}</p>
          <h1>{sec.title}</h1>
          <p className="lede">{sec.sub}</p>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div className="grid-2">
            {sec.pillars.map((pillar) => (
              <article className="feature" key={pillar.title}>
                <div className="icon" aria-hidden="true">
                  {pillar.icon}
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner pages={pages} lang={lang} />
    </>
  );
}
