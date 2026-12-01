import type { Dictionary, Locale } from '@/i18n/get-dictionary';
import { otherLocale } from '@/i18n/get-dictionary';
import { BRAND_NAME, LOGIN_URL } from '@/lib/site';

interface HeaderProps {
  dict: Dictionary;
  lang: Locale;
}

export default function Header({ dict, lang }: HeaderProps) {
  const other = otherLocale(lang);
  return (
    <header className="site-header">
      <div className="wrap">
        <a className="logo" href={`/${lang}`}>
          <span className="logo-mark">S</span>
          {BRAND_NAME}
        </a>
        <nav className="main-nav" aria-label={dict.nav.ariaLabel}>
          <a href="#features">{dict.nav.features}</a>
          <a href="#how">{dict.nav.how}</a>
          <a href="#pricing">{dict.nav.pricing}</a>
          <a href="#demo">{dict.nav.demo}</a>
        </nav>
        <div className="header-actions">
          <a className="lang-link" href={`/${other}`} hrefLang={other}>
            {dict.nav.langLabel}
          </a>
          <a className="btn btn-ghost" href={LOGIN_URL}>
            {dict.nav.login}
          </a>
          <a className="btn btn-gold" href="#demo">
            {dict.nav.demo}
          </a>
        </div>
      </div>
    </header>
  );
}
