import type { Dictionary } from '@/i18n/get-dictionary';

interface HowItWorksProps {
  dict: Dictionary;
}

export default function HowItWorks({ dict }: HowItWorksProps) {
  const how = dict.how;
  return (
    <section className="section sand" id="how">
      <div className="wrap">
        <p className="kicker">{how.kicker}</p>
        <h2>{how.title}</h2>
        <p className="sub">{how.sub}</p>
        <div className="steps">
          {how.steps.map((step) => (
            <div className="step" key={step.label}>
              <span className="num">{step.label}</span>
              <b>{step.title}</b>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
