import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPagesDictionary, isLocale, type Locale } from '@/i18n/get-dictionary';
import CtaBanner from '@/components/CtaBanner';

function KeyIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
    >
      <circle cx="8" cy="15" r="4.5" />
      <path d="m11.2 11.8 8.3-8.3" />
      <path d="m16.5 6.5 3 3" />
      <path d="m13.8 9.2 2.2 2.2" />
    </svg>
  );
}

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
                  {pillar.icon === 'key' ? <KeyIcon /> : pillar.icon}
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section sand">
        <div className="wrap">
          <p className="kicker">{sec.procurementKicker}</p>
          <h2>{sec.procurementTitle}</h2>
          <p className="sub">{sec.procurementSub}</p>
          <div className="faq-list" style={{ marginTop: 24 }}>
            {sec.procurementItems.map((item) => (
              <article className="faq-item" key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner pages={pages} lang={lang} />
    </>
  );
}
