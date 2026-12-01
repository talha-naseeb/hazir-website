import type { Dictionary } from '@/i18n/get-dictionary';

interface HeroProps {
  dict: Dictionary;
}

export default function Hero({ dict }: HeroProps) {
  const hero = dict.hero;
  return (
    <section className="hero">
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
            <a className="btn btn-gold btn-lg" href="#demo">
              {hero.ctaDemo}
            </a>
            <a className="btn btn-ghost btn-lg" href="#features">
              {hero.ctaFeatures}
            </a>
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
