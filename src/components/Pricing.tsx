import Link from 'next/link';
import type { Dictionary, Locale } from '@/i18n/get-dictionary';

interface PricingProps {
  dict: Dictionary;
  lang: Locale;
  hideHeading?: boolean;
}

export default function Pricing({ dict, lang, hideHeading }: PricingProps) {
  const pricing = dict.pricing;
  return (
    <section className="section white" id="pricing">
      <div className="wrap">
        {!hideHeading && (<><p className="kicker">{pricing.kicker}</p><h2>{pricing.title}</h2><p className="sub">{pricing.sub}</p></>)}
        <div className="pricing">
          {pricing.plans.map((plan) => (
            <article className={plan.featured ? 'plan featured' : 'plan'} key={plan.name}>
              {plan.featured ? <span className="tag">{plan.tag}</span> : null}
              <h3>{plan.name}</h3>
              <div className="plan-pricing">
                <span className="plan-price">{plan.price}</span>
                <span className="plan-unit">{plan.priceUnit}</span>
              </div>
              <p className="plan-pilot">{plan.pilotNote}</p>
              <p className="for">{plan.forWhom}</p>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <Link className="btn btn-primary" href={`/${lang}/demo`}>
                {plan.cta}
              </Link>
            </article>
          ))}
        </div>
        {pricing.pilotBanner && (
          <p className="pricing-pilot-banner">{pricing.pilotBanner}</p>
        )}
      </div>
    </section>
  );
}
