import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPagesDictionary, isLocale, type Locale } from '@/i18n/get-dictionary';
import EosbCalculator from '@/components/EosbCalculator';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const pages = getPagesDictionary(lang);
  return {
    title: pages.eosb.metaTitle,
    description: pages.eosb.metaDesc,
  };
}

export default async function EosbCalculatorPage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const pages = getPagesDictionary(lang);
  const e = pages.eosb;

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="kicker">{e.kicker}</p>
          <h1>{e.title}</h1>
          <p className="lede">{e.sub}</p>
        </div>
      </section>

      <section className="section sand">
        <div className="wrap">
          <EosbCalculator pages={pages} lang={lang} />
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div className="cta-band">
            <div>
              <h2>{e.result.ctaTitle}</h2>
              <p>{e.result.ctaSub}</p>
            </div>
            <div className="cta-actions">
              <Link className="btn btn-gold btn-lg" href={`/${lang}/demo`}>
                {pages.common.bookDemo}
              </Link>
              <Link className="btn btn-ghost btn-lg" href={`/${lang}/features/payroll`}>
                {pages.footer.links.payroll}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
