'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Locale } from '@/i18n/get-dictionary';

gsap.registerPlugin(ScrollTrigger);

interface MobileShowcaseProps {
  lang: Locale;
  showCta?: boolean;
}

const COPY = {
  en: {
    kicker: 'Employee Mobile App',
    title: 'Your entire HR desk in every employee’s pocket.',
    sub: 'Native English & Arabic RTL, Light & Dark modes, geo-verified clock-in, leave balances, and one-tap manager approvals — built for teams on the move.',
    cta: 'Explore Mobile & Bilingual',
    availability:
      'Employee mobile app available today via closed-track Google Play & iOS TestFlight for pilot teams — request instant access during your demo.',
    phones: [
      {
        src: '/screenshots/mobile-approvals-dark.png',
        alt: 'Hazir Mobile App — Manager Approvals in Dark Mode',
        label: 'One-tap Approvals',
      },
      {
        src: '/screenshots/mobile-dashboard-light.png',
        alt: 'Hazir Mobile App — Employee Dashboard in Light Mode',
        label: 'Live Dashboard',
      },
      {
        src: '/screenshots/mobile-dashboard-dark.png',
        alt: 'Hazir Mobile App — Employee Dashboard in Dark Mode',
        label: 'Dark Mode & RTL',
      },
    ],
  },
  ar: {
    kicker: 'تطبيق الموظفين على الجوال',
    title: 'مكتب الموارد البشرية بالكامل في جيب كل موظف.',
    sub: 'دعم أصلي للعربية والإنجليزية، الوضع الفاتح والداكن، حضور موثّق بالموقع الجغرافي، أرصدة الإجازات، وموافقات فورية للمديرين بضغطة واحدة.',
    cta: 'استكشف التطبيق واللغة العربية',
    availability:
      'تطبيق الموظفين متاح اليوم لفرق التجربة عبر مسار Google Play المغلق وiOS TestFlight — اطلب رابط الوصول الفوري أثناء العرض.',
    phones: [
      {
        src: '/screenshots/mobile-approvals-dark.png',
        alt: 'تطبيق حاضر — شاشة الموافقات بالوضع الداكن',
        label: 'موافقات فورية',
      },
      {
        src: '/screenshots/mobile-dashboard-light.png',
        alt: 'تطبيق حاضر — لوحة الموظف بالوضع الفاتح',
        label: 'لوحة التحكم المباشرة',
      },
      {
        src: '/screenshots/mobile-dashboard-dark.png',
        alt: 'تطبيق حاضر — لوحة الموظف بالوضع الداكن',
        label: 'الوضع الداكن والعربية',
      },
    ],
  },
} as const;

export default function MobileShowcase({
  lang,
  showCta = true,
}: MobileShowcaseProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const t = COPY[lang];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const left = el.querySelector('.phone-left');
      const center = el.querySelector('.phone-center');
      const right = el.querySelector('.phone-right');

      if (left) {
        gsap.fromTo(
          left,
          { y: 48, rotate: -2, opacity: 0.7 },
          {
            y: 0,
            rotate: -6,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 82%',
              end: 'center 52%',
              scrub: 0.9,
            },
          }
        );
      }
      if (center) {
        gsap.fromTo(
          center,
          { y: 26, scale: 0.96, opacity: 0.85 },
          {
            y: -10,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 82%',
              end: 'center 52%',
              scrub: 0.9,
            },
          }
        );
      }
      if (right) {
        gsap.fromTo(
          right,
          { y: 48, rotate: 2, opacity: 0.7 },
          {
            y: 0,
            rotate: 6,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 82%',
              end: 'center 52%',
              scrub: 0.9,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section mobile-showcase-section">
      <div className="wrap">
        <div className="mobile-showcase-head">
          <p className="kicker">
            {t.kicker}
          </p>
          <h2>{t.title}</h2>
          <p className="sub">{t.sub}</p>
        </div>

        <div className="phone-stage">
          <figure className="phone-card phone-left">
            <img
              src={t.phones[0].src}
              alt={t.phones[0].alt}
              width={940}
              height={1940}
              loading="lazy"
            />
            <figcaption>{t.phones[0].label}</figcaption>
          </figure>

          <figure className="phone-card phone-center">
            <img
              src={t.phones[1].src}
              alt={t.phones[1].alt}
              width={940}
              height={1940}
              loading="lazy"
            />
            <figcaption>{t.phones[1].label}</figcaption>
          </figure>

          <figure className="phone-card phone-right">
            <img
              src={t.phones[2].src}
              alt={t.phones[2].alt}
              width={940}
              height={1940}
              loading="lazy"
            />
            <figcaption>{t.phones[2].label}</figcaption>
          </figure>
        </div>

        <p className="pricing-pilot-banner" style={{ marginTop: 20 }}>
          {t.availability}
        </p>

        {showCta ? (
          <div className="mobile-showcase-cta">
            <Link className="btn btn-gold btn-lg" href={`/${lang}/features/bilingual`}>
              {t.cta}
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
