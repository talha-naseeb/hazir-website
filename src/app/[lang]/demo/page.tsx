import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  getDictionary,
  getPagesDictionary,
  isLocale,
  type Locale,
} from '@/i18n/get-dictionary';
import DemoForm from '@/components/DemoForm';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const pages = getPagesDictionary(lang);
  return {
    title: pages.demoPage.metaTitle,
    description: pages.demoPage.metaDesc,
  };
}

export default async function DemoPage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const pages = getPagesDictionary(lang);

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="kicker">{dict.demo.kicker}</p>
          <h1>{dict.demo.title}</h1>
          <p className="lede">{dict.demo.sub}</p>
          <div className="hero-points">
            {dict.demo.points.map((point) => (
              <span key={point}>{point}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section sand">
        <div className="wrap demo-grid">
          <div className="card">
            <h3>{pages.demoPage.agendaTitle}</h3>
            <ul className="check-list">
              {pages.demoPage.agendaItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <DemoForm dict={dict} />
        </div>
      </section>
    </>
  );
}
