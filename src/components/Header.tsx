'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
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
    { href: `/${lang}/security`, label: pages.nav.security },
  ];
  const activeIndex = navLinks.findIndex((item) => pathname.startsWith(item.href));

  // Sliding active-pill indicator: one element that glides (translateX + width)
  // to the active link instead of the background jumping between links.
  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const [indicator, setIndicator] = useState<{ x: number; width: number } | null>(null);
  const [animate, setAnimate] = useState(false);

  const measure = useCallback(() => {
    const el = activeIndex >= 0 ? linkRefs.current[activeIndex] : null;
    if (!el) {
      setIndicator(null);
      return;
    }
    // offsetLeft is a physical (left-based) coordinate even in RTL, which is
    // exactly what translateX from left:0 needs — no mirroring math required.
    setIndicator({ x: el.offsetLeft, width: el.offsetWidth });
  }, [activeIndex]);

  // Position before paint on mount / route change; the transition is only
  // enabled after the first frame so there is no glide-in flash on load.
  useLayoutEffect(() => {
    measure();
  }, [measure, pathname]);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setAnimate(true));
    const remeasureInstant = () => {
      setAnimate(false);
      measure();
      requestAnimationFrame(() => setAnimate(true));
    };
    window.addEventListener('resize', remeasureInstant);
    if (document.fonts?.ready) {
      document.fonts.ready.then(remeasureInstant).catch(() => undefined);
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', remeasureInstant);
    };
  }, [measure]);

  return (
    <header className="site-header">
      <div className="wrap">
        <Link className="logo" href={`/${lang}`} onClick={close}>
          <img
            src="/brand/hazir-mark-transparent.png"
            alt=""
            width={18}
            height={21}
            className="logo-mark"
          />
          {BRAND_NAME}
        </Link>

        <nav className="main-nav" aria-label={dict.nav.ariaLabel} ref={navRef}>
          <span
            aria-hidden="true"
            className={`nav-indicator${animate ? ' nav-indicator-animated' : ''}`}
            style={
              indicator
                ? {
                    transform: `translateX(${indicator.x}px)`,
                    width: `${indicator.width}px`,
                    opacity: 1,
                  }
                : { opacity: 0 }
            }
          />
          {navLinks.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              ref={(el) => {
                linkRefs.current[i] = el;
              }}
              className={i === activeIndex ? 'active' : undefined}
              aria-current={i === activeIndex ? 'page' : undefined}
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
              {navLinks.map((item, i) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={close}
                  className={i === activeIndex ? 'active' : undefined}
                >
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
