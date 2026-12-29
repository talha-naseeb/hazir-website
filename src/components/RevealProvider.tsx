"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/* Scroll-reveal layer (premium polish pass).
   Lenis already smooths scrolling and GSAP choreographs the special
   sections (dark-motion, mobile showcase, 3D stage). This fills the gap:
   generic sections/cards on every page fade+rise once as they enter.
   IntersectionObserver only — no scroll listeners, transform/opacity only,
   so zero layout shift. Initial hidden state is applied by JS (class rv),
   so no-JS / reduced-motion visitors always see content. */

const TARGETS = [
  "main .page-hero .wrap > *",
  "main .section:not(.dark-motion):not(.mobile-showcase-section) .wrap > *",
].join(", ");

const STAGGER_PARENTS =
  ".grid-2, .grid-3, .faq-list, .check-list, .demo-grid, .calc-grid, .page-hero-grid";

export default function RevealProvider() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const els = Array.from(document.querySelectorAll<HTMLElement>(TARGETS))
      .filter((el) => !el.closest(".dark-motion, .mobile-showcase-section, .hero"));

    // Stagger: children of grid/list containers reveal in sequence;
    // the container itself is not animated (avoids double motion).
    const final: HTMLElement[] = [];
    for (const el of els) {
      if (el.matches(STAGGER_PARENTS)) {
        Array.from(el.children).forEach((child, i) => {
          const c = child as HTMLElement;
          c.style.setProperty("--rv-d", `${Math.min(i, 6) * 70}ms`);
          final.push(c);
        });
      } else {
        final.push(el);
      }
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    for (const el of final) {
      el.classList.add("rv");
      io.observe(el);
    }

    return () => {
      io.disconnect();
      for (const el of final) el.classList.remove("rv", "in");
    };
  }, [pathname]);

  return null;
}
