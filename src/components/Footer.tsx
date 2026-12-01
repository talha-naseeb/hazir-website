import type { Dictionary, Locale } from '@/i18n/get-dictionary';
import { otherLocale } from '@/i18n/get-dictionary';
import { BRAND_NAME, LOGIN_URL } from '@/lib/site';

interface FooterProps {
  dict: Dictionary;
  lang: Locale;
}

export default function Footer({ dict, lang }: FooterProps) {
  const other = otherLocale(lang);
  return (
    <footer className="site-footer">
      <div className="wrap">
        <a className="logo" href={`/${lang}`}>
          <span className="logo-mark">S</span>
          {BRAND_NAME}
        </a>
        <nav className="footer-links" aria-label={dict.footer.ariaLabel}>
          <a href="#features">{dict.footer.features}</a>
          <a href="#pricing">{dict.footer.pricing}</a>
          <a href="#demo">{dict.footer.demo}</a>
          <a href={`/${other}`} hrefLang={other}>
            {dict.footer.langLabel}
          </a>
          <a href={LOGIN_URL}>{dict.footer.clientLogin}</a>
          <a href="#demo">{dict.footer.getApp}</a>
        </nav>
        <p className="copyright">{dict.footer.copyright}</p>
      </div>
    </footer>
  );
}
