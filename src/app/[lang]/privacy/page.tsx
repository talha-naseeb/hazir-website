import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPagesDictionary, isLocale, type Locale } from '@/i18n/get-dictionary';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const pages = getPagesDictionary(lang);
  return { title: pages.legal.privacyMetaTitle };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const pages = getPagesDictionary(lang);
  const l = pages.legal;

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="kicker">{l.updated}</p>
          <h1>{l.privacyTitle}</h1>
        </div>
      </section>

      <section className="section white">
        <div className="wrap legal-body">
          {l.privacySections.map((sec) => (
            <div className="legal-block" key={sec.heading}>
              <h2>{sec.heading}</h2>
              <p>{sec.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
