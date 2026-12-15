'use client';

// Demo-request form — presentational, exactly like the static site's
// script.js: submitting stores nothing, it only shows the confirmation
// toast (the product's notification pattern) and resets the form.
// Wire it to a real endpoint/CRM before relying on it for lead capture.

import { useEffect, useRef, useState } from 'react';
import type { Dictionary } from '@/i18n/get-dictionary';
import CustomSelect from '@/components/CustomSelect';

interface DemoFormProps {
  dict: Dictionary;
}

export default function DemoForm({ dict }: DemoFormProps) {
  const form = dict.demo.form;
  const [size, setSize] = useState(form.sizeOptions[0] ?? '');
  const [toastVisible, setToastVisible] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    setSize(form.sizeOptions[0] ?? '');
  }, [form.sizeOptions]);

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setToastVisible(true);
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToastVisible(false), 5000);
    event.currentTarget.reset();
    setSize(form.sizeOptions[0] ?? '');
  }

  return (
    <>
      <form className="demo-form" onSubmit={handleSubmit}>
        <label>
          {form.nameLabel}
          <input type="text" name="name" required autoComplete="name" placeholder={form.namePlaceholder} />
        </label>
        <label>
          {form.emailLabel}
          <input type="email" name="email" required autoComplete="email" placeholder={form.emailPlaceholder} />
        </label>
        <label>
          {form.companyLabel}
          <input type="text" name="company" required autoComplete="organization" placeholder={form.companyPlaceholder} />
        </label>
        <div className="field-group">
          <span className="field-label">{form.sizeLabel}</span>
          <CustomSelect
            name="size"
            ariaLabel={form.sizeLabel}
            value={size}
            onChange={setSize}
            options={form.sizeOptions.map((option) => ({
              value: option,
              label: option,
            }))}
          />
        </div>
        <label>
          {form.notesLabel}
          <textarea name="notes" rows={3} placeholder={form.notesPlaceholder} />
        </label>
        <button className="btn btn-primary btn-lg" type="submit" style={{ width: '100%' }}>
          {form.submit}
        </button>
        <p className="form-note">{form.note}</p>
      </form>
      <div className={toastVisible ? 'toast show' : 'toast'} role="status" aria-live="polite">
        <div className="toast-card">{toastVisible ? form.success : ''}</div>
      </div>
    </>
  );
}
