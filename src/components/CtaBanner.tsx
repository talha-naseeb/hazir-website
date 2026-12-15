import Link from 'next/link';
import type { Locale, PagesDictionary } from '@/i18n/get-dictionary';

interface CtaBannerProps {
  pages: PagesDictionary;
  lang: Locale;
}

export default function CtaBanner({ pages, lang }: CtaBannerProps) {
  return (
    <section className="section sand">
      <div className="wrap">
        <div className="cta-band">
          <div>
            <h2>{pages.common.readyTitle}</h2>
            <p>{pages.common.readySub}</p>
          </div>
          <div className="cta-actions">
            <Link className="btn btn-gold btn-lg" href={`/${lang}/demo`}>
              {pages.common.bookDemo}
            </Link>
            <Link className="btn btn-ghost btn-lg" href={`/${lang}/compare`}>
              {pages.common.compareApps}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
