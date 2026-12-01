import type { Dictionary } from '@/i18n/get-dictionary';

interface FeaturesProps {
  dict: Dictionary;
}

export default function Features({ dict }: FeaturesProps) {
  const features = dict.features;
  return (
    <section className="section white" id="features">
      <div className="wrap">
        <p className="kicker">{features.kicker}</p>
        <h2>{features.title}</h2>
        <p className="sub">{features.sub}</p>
        <div className="features">
          {features.items.map((item) => (
            <article className="feature" key={item.title}>
              <div className="icon" aria-hidden="true">
                {item.icon}
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
