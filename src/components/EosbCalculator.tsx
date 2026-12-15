'use client';

import { useState } from 'react';
import type { Locale, PagesDictionary } from '@/i18n/get-dictionary';
import CustomSelect from '@/components/CustomSelect';

interface EosbCalculatorProps {
  pages: PagesDictionary;
  lang: Locale;
}

export default function EosbCalculator({ pages, lang }: EosbCalculatorProps) {
  const [reason, setReason] = useState<'termination' | 'resignation'>('termination');
  const [salary, setSalary] = useState<number>(10000);
  const [years, setYears] = useState<number>(4);
  const [months, setMonths] = useState<number>(6);
  const [days, setDays] = useState<number>(0);

  const e = pages.eosb;
  const safeSalary = Math.max(0, Number.isFinite(salary) ? salary : 0);
  const safeYears = Math.max(0, Number.isFinite(years) ? years : 0);
  const safeMonths = Math.min(11, Math.max(0, Number.isFinite(months) ? months : 0));
  const safeDays = Math.min(30, Math.max(0, Number.isFinite(days) ? days : 0));

  const totalYears = safeYears + safeMonths / 12 + safeDays / 365;
  const firstFiveAward = Math.min(totalYears, 5) * 0.5 * safeSalary;
  const afterFiveAward = Math.max(totalYears - 5, 0) * 1.0 * safeSalary;
  const baseAward = firstFiveAward + afterFiveAward;

  let multiplier = 1;
  let tierLabel = e.result.tierFull;
  if (reason === 'resignation') {
    if (totalYears < 2) {
      multiplier = 0;
      tierLabel = e.result.tierZero;
    } else if (totalYears < 5) {
      multiplier = 1 / 3;
      tierLabel = e.result.tierOneThird;
    } else if (totalYears < 10) {
      multiplier = 2 / 3;
      tierLabel = e.result.tierTwoThirds;
    } else {
      multiplier = 1;
      tierLabel = e.result.tierResignFull;
    }
  }

  const finalAward = baseAward * multiplier;
  const fmt = new Intl.NumberFormat(lang === 'ar' ? 'ar-SA' : 'en-SA', {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  });

  return (
    <div className="calc-grid">
      <div className="demo-form">
        <div className="field-group">
          <span className="field-label">{e.form.reasonLabel}</span>
          <CustomSelect
            name="reason"
            ariaLabel={e.form.reasonLabel}
            value={reason}
            onChange={(val) => setReason(val as 'termination' | 'resignation')}
            options={[
              { value: 'termination', label: e.form.reasons.termination },
              { value: 'resignation', label: e.form.reasons.resignation },
            ]}
          />
        </div>

        <label>
          {e.form.salaryLabel}
          <input
            type="number"
            min={0}
            step={500}
            value={salary}
            onChange={(ev) => setSalary(Number(ev.target.value))}
          />
        </label>

        <div className="grid-3" style={{ gap: 12 }}>
          <label>
            {e.form.yearsLabel}
            <input
              type="number"
              min={0}
              max={60}
              value={years}
              onChange={(ev) => setYears(Number(ev.target.value))}
            />
          </label>
          <label>
            {e.form.monthsLabel}
            <input
              type="number"
              min={0}
              max={11}
              value={months}
              onChange={(ev) => setMonths(Number(ev.target.value))}
            />
          </label>
          <label>
            {e.form.daysLabel}
            <input
              type="number"
              min={0}
              max={30}
              value={days}
              onChange={(ev) => setDays(Number(ev.target.value))}
            />
          </label>
        </div>

        <p className="form-note">{e.form.calculateNote}</p>
      </div>

      <div className="calc-result" aria-live="polite">
        <p className="kicker">
          {e.result.heading}
        </p>
        <div className="calc-amount">
          {fmt.format(finalAward)} {e.result.currency}
        </div>

        <div className="calc-breakdown">
          <div className="calc-row">
            <span>{e.result.totalService}</span>
            <strong>
              {safeYears} {e.result.yearsUnit} · {safeMonths} {e.result.monthsUnit}
            </strong>
          </div>
          <div className="calc-row">
            <span>{e.result.firstFive}</span>
            <strong>
              {fmt.format(firstFiveAward)} {e.result.currency}
            </strong>
          </div>
          <div className="calc-row">
            <span>{e.result.afterFive}</span>
            <strong>
              {fmt.format(afterFiveAward)} {e.result.currency}
            </strong>
          </div>
          <div className="calc-row">
            <span>{e.result.fullAward}</span>
            <strong>
              {fmt.format(baseAward)} {e.result.currency}
            </strong>
          </div>
          <div className="calc-row">
            <span>{e.result.tierApplied}</span>
            <strong>{tierLabel}</strong>
          </div>
        </div>

        <p className="calc-disclaimer">{e.result.disclaimer}</p>
      </div>
    </div>
  );
}
