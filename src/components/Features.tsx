import Link from 'next/link';
import {
  featureSlugs,
  type Dictionary,
  type Locale,
  type PagesDictionary,
} from '@/i18n/get-dictionary';

interface FeaturesProps {
  dict: Dictionary;
  pages: PagesDictionary;
  lang: Locale;
  hideHeading?: boolean;
}

export default function Features({ dict, pages, lang, hideHeading }: FeaturesProps) {
  const features = dict.features;
  return (
    <section className="section white" id="features">
      <div className="wrap">
        {!hideHeading && (<><p className="kicker">{features.kicker}</p><h2>{features.title}</h2><p className="sub">{features.sub}</p></>)}
        <div className="features">
          {features.items.map((item, idx) => {
            const slug = featureSlugs[idx];
            return (
              <Link
                className="feature feature-link-card"
                key={item.title}
                href={`/${lang}/features/${slug}`}
              >
                <div className="icon" aria-hidden="true">
                  {item.icon}
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="card-cta">{pages.common.learnMore}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
