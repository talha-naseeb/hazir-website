import Link from 'next/link';
import type { Dictionary, Locale, PagesDictionary } from '@/i18n/get-dictionary';
import { otherLocale } from '@/i18n/get-dictionary';
import { BRAND_NAME, LOGIN_URL } from '@/lib/site';

interface FooterProps {
  dict: Dictionary;
  pages: PagesDictionary;
  lang: Locale;
}

export default function Footer({ dict, pages, lang }: FooterProps) {
  const other = otherLocale(lang);
  const f = pages.footer;

  return (
    <footer className="site-footer">
      {/* Giant blurred ح watermark — same atmosphere treatment as the hero */}
      <img
        className="footer-watermark"
        src="/brand/hazir-mark-transparent.png"
        alt=""
        aria-hidden="true"
      />
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="logo" href={`/${lang}`}>
              <img
                src="/brand/hazir-mark-transparent.png"
                alt=""
                width={18}
                height={21}
                className="logo-mark"
              />
              {BRAND_NAME}
            </Link>
            <p className="footer-tagline">{f.tagline}</p>
            <div className="footer-meta-links">
              <Link href={`/${other}`} hrefLang={other}>
                {dict.footer.langLabel}
              </Link>
              <span>·</span>
              <a href={LOGIN_URL}>{dict.footer.clientLogin}</a>
            </div>
          </div>

          <div className="footer-col">
            <h4>{f.cols.product}</h4>
            <Link href={`/${lang}/features`}>{f.links.overview}</Link>
            <Link href={`/${lang}/features/attendance`}>{f.links.attendance}</Link>
            <Link href={`/${lang}/features/leave`}>{f.links.leave}</Link>
            <Link href={`/${lang}/features/payroll`}>{f.links.payroll}</Link>
            <Link href={`/${lang}/features/documents`}>{f.links.documents}</Link>
            <Link href={`/${lang}/features/ai-copilot`}>{f.links.aiCopilot}</Link>
          </div>

          <div className="footer-col">
            <h4>{f.cols.solutions}</h4>
            <Link href={`/${lang}/solutions`}>{f.links.solutions}</Link>
            <Link href={`/${lang}/compare`}>{f.links.compare}</Link>
            <Link href={`/${lang}/pricing`}>{f.links.pricing}</Link>
            <Link href={`/${lang}/demo`}>{f.links.demo}</Link>
          </div>

          <div className="footer-col">
            <h4>{f.cols.resources}</h4>
            <Link href={`/${lang}/tools/eosb-calculator`}>{f.links.eosb}</Link>
            <Link href={`/${lang}/security`}>{f.links.security}</Link>
            <Link href={`/${lang}/about`}>{f.links.about}</Link>
            <Link href={`/${lang}/privacy`}>{f.links.privacy}</Link>
            <Link href={`/${lang}/terms`}>{f.links.terms}</Link>
          </div>
        </div>

        <p className="copyright">{dict.footer.copyright}</p>
      </div>
    </footer>
  );
}
