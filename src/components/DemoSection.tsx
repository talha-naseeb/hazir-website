import type { Dictionary } from '@/i18n/get-dictionary';
import DemoForm from './DemoForm';

interface DemoSectionProps {
  dict: Dictionary;
}

export default function DemoSection({ dict }: DemoSectionProps) {
  const demo = dict.demo;
  return (
    <section className="section sand" id="demo">
      <div className="wrap demo-grid">
        <div>
          <p className="kicker">{demo.kicker}</p>
          <h2>{demo.title}</h2>
          <p className="sub">{demo.sub}</p>
          <div className="hero-points" style={{ color: 'var(--ink-soft)' }}>
            {demo.points.map((point) => (
              <span key={point}>{point}</span>
            ))}
          </div>
        </div>
        <DemoForm dict={dict} />
      </div>
    </section>
  );
}
