![Hazir](public/brand/hazir-logo-navy.png)

# Hazir marketing website — Next.js

Next.js (App Router) + TypeScript port of the static site in `../website`.
Same design (Theme 2 — Emerald + Sand), same copy, both languages:

- `/` redirects to `/en`
- `/en` — English (LTR)
- `/ar` — Arabic (full RTL)

## Run it

```bash
npm install
npm run dev     # http://localhost:3002  (3001 is the web-admin, 4000 the API)
npm run build   # production build check
npm run start   # serve the production build on port 3002
```

## Structure

```
src/
  app/
    layout.tsx          pass-through root layout (html lives in [lang])
    page.tsx            redirects / → /en
    globals.css         the static site's styles.css, unchanged
    [lang]/
      layout.tsx        <html lang dir>, fonts, per-locale metadata
      page.tsx          section composition
  i18n/
    get-dictionary.ts   locale list + lookup (hand-rolled, no next-intl)
    dictionaries/
      en.ts             all English copy + the Dictionary type
      ar.ts             all Arabic copy (typed against en)
  components/           one component per section: Header, Hero, Features,
                        HowItWorks, Pricing, DemoSection, DemoForm, Footer
  lib/site.ts           deploy-time constants (panel login URL)
```

All user-visible copy lives in the two dictionaries — components receive
dictionary props and contain no hardcoded text.

## Before going live — deploy-time TODOs (carried over from the static site)

1. **Login links** point at `https://app.hazir.online` by
   default via `LOGIN_URL` in `src/lib/site.ts` (override with `NEXT_PUBLIC_LOGIN_URL`).
2. **App links** ("Get the app") point at `#demo` as placeholders. Replace
   with the real App Store / Google Play listings once published.
3. **Demo form has no backend.** Submitting only shows a confirmation
   toast — no lead is stored or emailed anywhere. Wire `DemoForm` to a
   real endpoint (CRM, form service, or a backend route) before using the
   page for lead capture. The confirmation copy in both locales already
   says the team follows up by email, so do not publish until the wiring
   exists.
4. Pricing copy intentionally avoids hard prices; plan names and seat
   counts match the product plans (Business Starter ≤10 seats, Business
   Growth ≤50, Enterprise custom).

The static site in `../website` is untouched and remains the fallback.
