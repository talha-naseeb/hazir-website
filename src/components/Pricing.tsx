import type { Dictionary } from '@/i18n/get-dictionary';

interface PricingProps {
  dict: Dictionary;
}

export default function Pricing({ dict }: PricingProps) {
  const pricing = dict.pricing;
  return (
    <section className="section white" id="pricing">
      <div className="wrap">
        <p className="kicker">{pricing.kicker}</p>
        <h2>{pricing.title}</h2>
        <p className="sub">{pricing.sub}</p>
        <div className="pricing">
          {pricing.plans.map((plan) => (
            <article className={plan.featured ? 'plan featured' : 'plan'} key={plan.name}>
              {plan.featured ? <span className="tag">{plan.tag}</span> : null}
              <h3>{plan.name}</h3>
              <p className="for">{plan.forWhom}</p>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a className="btn btn-primary" href="#demo">
                {plan.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
