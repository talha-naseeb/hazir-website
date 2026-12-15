'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Dictionary, Locale, PagesDictionary } from '@/i18n/get-dictionary';
import { otherLocale } from '@/i18n/get-dictionary';
import { BRAND_NAME, LOGIN_URL } from '@/lib/site';

interface HeaderProps {
  dict: Dictionary;
  pages: PagesDictionary;
  lang: Locale;
}

export default function Header({ dict, pages, lang }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname() || `/${lang}`;
  const other = otherLocale(lang);

  // Swap leading /en or /ar while preserving the current sub-route.
  const switchHref = pathname.replace(new RegExp(`^/${lang}(?=/|$)`), `/${other}`);
  const close = () => setMobileOpen(false);

  const navLinks = [
    { href: `/${lang}/features`, label: dict.nav.features },
    { href: `/${lang}/solutions`, label: pages.nav.solutions },
    { href: `/${lang}/compare`, label: pages.nav.compare },
    { href: `/${lang}/pricing`, label: pages.nav.pricing },
  ];

  return (
    <header className="site-header">
      <div className="wrap">
        <Link className="logo" href={`/${lang}`} onClick={close}>
          <img
            src="/brand/shiftly-icon.png"
            alt=""
            width={34}
            height={34}
            className="logo-img"
          />
          {BRAND_NAME}
        </Link>

        <nav className="main-nav" aria-label={dict.nav.ariaLabel}>
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={pathname.startsWith(item.href) ? 'active' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link className="lang-link" href={switchHref} hrefLang={other} onClick={close}>
            {dict.nav.langLabel}
          </Link>
          <a className="btn btn-ghost hide-sm" href={LOGIN_URL}>
            {dict.nav.login}
          </a>
          <Link className="btn btn-gold" href={`/${lang}/demo`} onClick={close}>
            {dict.nav.demo}
          </Link>
          <button
            type="button"
            className="mobile-toggle"
            aria-label={mobileOpen ? pages.nav.menuClose : pages.nav.menuOpen}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="mobile-drawer">
          <div className="wrap">
            <div className="mobile-group">
              {navLinks.map((item) => (
                <Link key={item.href} href={item.href} onClick={close}>
                  {item.label}
                </Link>
              ))}
              <Link href={`/${lang}/tools/eosb-calculator`} onClick={close}>
                {pages.footer.links.eosb}
              </Link>
              <Link href={`/${lang}/security`} onClick={close}>
                {pages.footer.links.security}
              </Link>
              <a href={LOGIN_URL}>{dict.nav.login}</a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
