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
    title: pages.compare.metaTitle,
    description: pages.compare.metaDesc,
  };
}

export default async function ComparePage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const pages = getPagesDictionary(lang);
  const cmp = pages.compare;

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="kicker">{cmp.kicker}</p>
          <h1>{cmp.title}</h1>
          <p className="lede">{cmp.sub}</p>
          <div className="hero-cta">
            <Link className="btn btn-gold btn-lg" href={`/${lang}/demo`}>
              {pages.common.bookDemo}
            </Link>
            <Link className="btn btn-ghost btn-lg" href={`/${lang}/pricing`}>
              {pages.common.viewPricing}
            </Link>
          </div>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div className="table-scroll">
            <table className="cmp-table">
              <thead>
                <tr>
                  <th>{cmp.tableHeaders.criteria}</th>
                  <th className="col-shiftly">{cmp.tableHeaders.shiftly}</th>
                  <th>{cmp.tableHeaders.jisr}</th>
                  <th>{cmp.tableHeaders.bayzat}</th>
                  <th>{cmp.tableHeaders.zenhr}</th>
                  <th>{cmp.tableHeaders.spreadsheets}</th>
                </tr>
              </thead>
              <tbody>
                {cmp.rows.map((row) => (
                  <tr key={row.criteria}>
                    <td>{row.criteria}</td>
                    <td className="col-shiftly">{row.shiftly}</td>
                    <td>{row.jisr}</td>
                    <td>{row.bayzat}</td>
                    <td>{row.zenhr}</td>
                    <td>{row.spreadsheets}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="form-note" style={{ marginTop: 14 }}>
            {cmp.disclaimer}
          </p>
        </div>
      </section>

      <section className="section sand">
        <div className="wrap">
          <h2>{cmp.whenTitle}</h2>
          <div className="grid-3" style={{ marginTop: 24 }}>
            {cmp.whenPoints.map((pt) => (
              <article className="card" key={pt.title}>
                <h3>{pt.title}</h3>
                <p>{pt.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner pages={pages} lang={lang} />
    </>
  );
}
