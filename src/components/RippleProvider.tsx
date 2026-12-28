'use client';

import { useEffect } from 'react';

const INTERACTIVE_SELECTOR =
  '.btn, .feature-link-card, .phone-tab, .mobile-toggle, .custom-select-trigger, .custom-select-option, .dropdown-item, .dropdown-footer';

const KEYBOARD_SELECTOR =
  '.btn, .phone-tab, .mobile-toggle, .custom-select-trigger';

const SHOWCASE_SELECTOR =
  '.hero, .page-hero, .mobile-showcase-section, .cta-band';

export default function RippleProvider() {
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    const pendingTimers = new Set<number>();

    const spawnRipple = (
      host: HTMLElement,
      className: 'shiftly-ripple' | 'shiftly-surface-ripple',
      x: number,
      y: number,
      diameter: number,
      fallbackMs: number
    ) => {
      const ripple = document.createElement('span');
      ripple.className = className;
      ripple.setAttribute('aria-hidden', 'true');
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      ripple.style.width = `${diameter}px`;
      ripple.style.height = `${diameter}px`;

      const cleanup = () => {
        if (timerId) {
          window.clearTimeout(timerId);
          pendingTimers.delete(timerId);
        }
        ripple.remove();
      };

      const timerId = window.setTimeout(cleanup, fallbackMs);
      pendingTimers.add(timerId);
      ripple.addEventListener('animationend', cleanup, { once: true });

      host.appendChild(ripple);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (motionQuery.matches) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;

      const target = e.target;
      if (!(target instanceof Element)) return;

      const interactiveHost = target.closest<HTMLElement>(INTERACTIVE_SELECTOR);
      if (interactiveHost) {
        const rect = interactiveHost.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const maxDist = Math.max(
          Math.hypot(x, y),
          Math.hypot(rect.width - x, y),
          Math.hypot(x, rect.height - y),
          Math.hypot(rect.width - x, rect.height - y)
        );
        const diameter = Math.ceil(maxDist * 2.1);
        spawnRipple(interactiveHost, 'shiftly-ripple', x, y, diameter, 750);
        return;
      }

      const showcaseHost = target.closest<HTMLElement>(SHOWCASE_SELECTOR);
      if (
        showcaseHost &&
        !target.closest('a, button, input, select, textarea, label')
      ) {
        const rect = showcaseHost.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        spawnRipple(showcaseHost, 'shiftly-surface-ripple', x, y, 240, 1000);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (motionQuery.matches || e.repeat) return;
      if (e.key !== 'Enter' && e.key !== ' ') return;

      const active = document.activeElement;
      if (!(active instanceof HTMLElement)) return;
      if (!active.matches(KEYBOARD_SELECTOR)) return;

      const rect = active.getBoundingClientRect();
      const x = rect.width / 2;
      const y = rect.height / 2;
      const diameter = Math.ceil(Math.hypot(x, y) * 2.1);
      spawnRipple(active, 'shiftly-ripple', x, y, diameter, 750);
    };

    document.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('keydown', onKeyDown, { passive: true });

    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
      pendingTimers.forEach((id) => window.clearTimeout(id));
      pendingTimers.clear();
    };
  }, []);

  return null;
}
