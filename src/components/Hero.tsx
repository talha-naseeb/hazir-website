import Link from 'next/link';
import type { Dictionary, Locale } from '@/i18n/get-dictionary';

interface HeroProps {
  dict: Dictionary;
  lang: Locale;
}

export default function Hero({ dict, lang }: HeroProps) {
  const hero = dict.hero;
  return (
    <section className="hero">
      {/* Saudi skyline — Kingdom Centre, Al Faisaliah, domes/minarets */}
      <img className="hero-skyline" src="/brand/email-skyline.png" alt="" aria-hidden="true" />
      <div className="wrap">
        <div>
          <span className="hero-badge">{hero.badge}</span>
          <h1>
            {hero.titlePre}
            <span className="accent">{hero.titleAccent}</span>
            {hero.titlePost}
          </h1>
          <p className="lede">{hero.lede}</p>
          <div className="hero-cta">
            <Link className="btn btn-gold btn-lg" href={`/${lang}/demo`}>
              {hero.ctaDemo}
            </Link>
            <Link className="btn btn-ghost btn-lg" href={`/${lang}/features`}>
              {hero.ctaFeatures}
            </Link>
          </div>
          <div className="hero-points">
            {hero.points.map((point) => (
              <span key={point}>{point}</span>
            ))}
          </div>
        </div>
        <div className="mock" role="img" aria-label={hero.mock.ariaLabel}>
          <div className="mock-head">
            <strong>{hero.mock.heading}</strong>
            <span className="pill">{hero.mock.live}</span>
          </div>
          <div className="mock-stats">
            {hero.mock.stats.map((stat) => (
              <div className="mock-stat" key={stat.label}>
                <b>{stat.value}</b>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
          {hero.mock.rows.map((row) => (
            <div className="mock-row" key={row.text}>
              <span className={row.sand ? 'avatar sand' : 'avatar'}>{row.initials}</span>
              {row.text}
              <span className="ok">{row.status}</span>
              <span className="time">{row.time}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
