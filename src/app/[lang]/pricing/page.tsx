import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  getDictionary,
  getPagesDictionary,
  isLocale,
  type Locale,
} from '@/i18n/get-dictionary';
import Pricing from '@/components/Pricing';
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
    title: pages.pricingPage.metaTitle,
    description: pages.pricingPage.metaDesc,
  };
}

export default async function PricingPage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const pages = getPagesDictionary(lang);
  const pp = pages.pricingPage;

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="kicker">{dict.pricing.kicker}</p>
          <h1>{dict.pricing.title}</h1>
          <p className="lede">{dict.pricing.sub}</p>
        </div>
      </section>

      <Pricing dict={dict} lang={lang} hideHeading />

      <section className="section sand">
        <div className="wrap">
          <p className="kicker">{pp.matrixKicker}</p>
          <h2>{pp.matrixTitle}</h2>
          <div className="table-scroll" style={{ marginTop: 24 }}>
            <table className="cmp-table">
              <thead>
                <tr>
                  <th>{pp.matrixHeaders.feature}</th>
                  <th>{pp.matrixHeaders.starter}</th>
                  <th className="col-shiftly">{pp.matrixHeaders.growth}</th>
                  <th>{pp.matrixHeaders.enterprise}</th>
                </tr>
              </thead>
              <tbody>
                {pp.matrixRows.map((row) => (
                  <tr key={row.feature}>
                    <td>{row.feature}</td>
                    <td>{row.starter}</td>
                    <td className="col-shiftly">{row.growth}</td>
                    <td>{row.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <p className="kicker">{pp.faqKicker}</p>
          <h2>{pp.faqTitle}</h2>
          <div className="faq-list" style={{ marginTop: 24 }}>
            {pp.faqs.map((faq) => (
              <article className="faq-item" key={faq.q}>
                <h3>{faq.q}</h3>
                <p>{faq.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner pages={pages} lang={lang} />
    </>
  );
}
