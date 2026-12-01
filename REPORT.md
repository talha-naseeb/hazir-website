# Website → Next.js Port — Report

**What was built:** a complete Next.js (App Router) + TypeScript project at
`Mac-HR/website-next/`, a faithful port of the static marketing site in
`Mac-HR/website/`. The static folder was **not modified** and remains the
fallback. Nothing was installed or run on the Mac — `npm install` /
`npm run dev` / `npm run build` are Talha's commands (see
`Mac-HR/WEBSITE-NEXT-COMMANDS.txt`; dev server on port **3002**).

## Static site inventory (ground truth)

`website/` contains exactly 5 files — no images, no fonts, no asset folders:

| File | Contents |
|---|---|
| `index.html` (11,402 B) | English page, `<html lang="en" dir="ltr">` |
| `ar.html` (14,023 B) | Arabic mirror, `<html lang="ar" dir="rtl">` |
| `styles.css` (10,416 B) | Theme 2 (Emerald + Sand) stylesheet shared by both |
| `script.js` (908 B) | Demo-form submit → confirmation toast, form reset; stores nothing |
| `README.md` | Static-site notes + deploy-time TODOs |

**Sections (identical order in both locales):**
1. **Header** — CSS "S" logo mark + "Shiftly", nav (Features / How it works / Pricing / Book a demo), language switch, Log in (→ `http://localhost:3001`), gold Book-a-demo button
2. **Hero** — badge, H1 with emerald accent span, lede, 2 CTAs, 3 checkmark points, and a pure-CSS dashboard mock (header + Live pill, 3 stats, 4 attendance rows with avatar initials — Arabic version uses single Arabic letters and translated row text)
3. **Features** (`#features`, white) — kicker/H2/sub + 6 cards with glyph icons (◎ ☰ ﷼ ▤ ✦, and ع in EN / "A" in AR for the bilingual card)
4. **How it works** (`#how`, sand) — 4 numbered steps
5. **Pricing** (`#pricing`, white) — 3 plans (Business Starter ≤10 seats, Business Growth ≤50 featured with "Most popular" tag, Enterprise custom); no hard prices, by design
6. **Demo** (`#demo`, sand) — pitch text + 3 points, and the demo form (name, work email, company, team-size select 1–10/11–50/51–200/200+, optional notes, submit, form note). Submit shows the success toast for 5 s and resets — **no backend, nothing stored**
7. **Toast** — floating confirmation card (the product's notification pattern)
8. **Footer** — logo, links (incl. language switch, Client login → localhost:3001, Get the app → #demo), copyright line

**Assets:** there are **none to copy** — the logo is a styled text "S" in
CSS, fonts load from Google Fonts (Plus Jakarta Sans + Tajawal), and the
dashboard visual is pure CSS. `website-next/public/` was created empty for
future assets; nothing needs manual copying.

## Project tree (as written on the Mac, verified by listing + read-back diffs)

```
website-next/
  package.json            next ^15.1.0, react ^19, react-dom ^19 (dev: typescript, @types/*)
  next.config.ts
  tsconfig.json           @/* → ./src/* path alias
  .gitignore              node_modules / .next / next-env.d.ts
  README.md               run instructions, structure, deploy-time TODOs
  public/                 (empty — the static site has no binary assets)
  src/
    app/
      layout.tsx          pass-through root layout (see note below)
      page.tsx            / → redirect to /en
      globals.css         the static styles.css, byte-identical
      [lang]/
        layout.tsx        <html lang dir> per locale, font links, generateStaticParams, per-locale metadata
        page.tsx          composes the 7 section components
    i18n/
      get-dictionary.ts   locales ['en','ar'], Locale type, getDictionary()
      dictionaries/
        en.ts             ALL English copy; exports the Dictionary type (typeof en)
        ar.ts             ALL Arabic copy, typed `ar: Dictionary`
    components/
      Header.tsx  Hero.tsx  Features.tsx  HowItWorks.tsx  Pricing.tsx
      DemoSection.tsx  DemoForm.tsx ('use client')  Footer.tsx
    lib/site.ts           LOGIN_URL deploy-time constant + brand name
```

## Design decisions

- **Root page:** `src/app/page.tsx` calls `redirect('/en')` — mirrors the
  static site where `index.html` was the English entry; Arabic lives at
  `/ar`, and the header/footer language switch links between them (the
  static `ar.html`/`index.html` cross-links).
- **Root layout:** with a `[lang]` segment, `<html lang/dir>` must be
  rendered per locale, so `src/app/layout.tsx` is a pass-through and
  `[lang]/layout.tsx` renders `<html>` (`dir="rtl"` for Arabic) — the
  standard App Router i18n pattern. Both locales are prerendered via
  `generateStaticParams`; unknown locales 404.
- **CSS:** `globals.css` is the static `styles.css` **byte-for-byte**
  (verified by diff) — one global stylesheet is the sensible split for a
  single landing page and guarantees design parity, including the
  `[dir='rtl'] body` font rule, which works unchanged since `dir` sits on
  `<html>`. The two inline styles in the static HTML (demo points colour
  override, full-width submit button) are preserved as inline styles.
- **Fonts:** the same Google Fonts `<link>` tags as the static `<head>`
  (Plus Jakarta Sans 400/600/700/800 + Tajawal 400/700/800) — chosen over
  `next/font` so the CSS font-family names resolve exactly as before.
- **Metadata:** per-locale `generateMetadata` returns the exact title and
  description from each static page's `<head>`.
- **DemoForm:** a client component replicating `script.js` 1:1 —
  `preventDefault`, show the locale's success message in the toast for
  5 s (timer cleared on re-submit/unmount), reset the form. Nothing is
  stored or sent, exactly like the static version.
- **No Tailwind, no next-intl** — dependencies are only `next`, `react`,
  `react-dom` (+ TS types in devDependencies).

## Dictionary coverage

Every user-visible string from both static pages is in the dictionaries —
meta title/description, nav + aria labels, hero badge/H1 (split
pre/accent/post around the accent span)/lede/CTAs/points, the full mock
(aria label, heading, Live pill, 3 stats, 4 rows × initials/sand/text/
status/time — including the locale-specific avatar letters and the
"Sun–Tue" / "الأحد–الثلاثاء" row), all 6 features (icons included, since
the bilingual card's glyph differs per locale), all 4 steps, all 3 plans
(name, audience line, feature lists, CTAs, the featured tag), the demo
section and every form label/placeholder/option/note/success message, and
the footer including copyright. Components contain no hardcoded copy; the
only literals left in components are the brand name "Shiftly" / logo
letter "S" (from `lib/site.ts`) and the login URL constant — both
locale-independent, and the URL carries the static site's deploy-time
TODO comment.

Locale quirks preserved: AR hero badge mixes Arabic with "English"; the
AR email placeholder stays `you@company.com`; team-size options are the
same numerals in both; plan `tag`/`featured` are modelled as fields on
every plan (empty/false when absent) so both dictionaries share one type.

## Validation

- Full local staging copy type-checked with `tsc -p tsconfig.json
  --noEmit --strict`: **zero errors** other than the expected
  missing-`node_modules` noise on the VM (unresolved `next`/`react`
  imports and JSX intrinsic attributes — these resolve after
  `npm install`). In particular, the Arabic dictionary type-checks
  against the `Dictionary` type derived from English, and all component
  prop types line up. One real issue the check caught (a `Locale`
  narrowing point in `[lang]/page.tsx`) was fixed before delivery.
- `globals.css` diffed **identical** to the static `styles.css`.
- All 22 project files were written to the Mac via `files.write` with
  byte counts matching the validated staging copies; the Arabic
  dictionary and `[lang]/page.tsx` were uploaded back and diffed
  **identical**. The final Mac tree was listed folder by folder.
- **Not run:** `npm install`, `npm run dev`, `npm run build` — no shell
  on the Mac; they are in `WEBSITE-NEXT-COMMANDS.txt`.

## Anything with no clean Next equivalent

Nothing structural. Two honest notes:
1. The static pages are separate full HTML documents; in Next the Arabic
   and English pages share one component tree and differ only by
   dictionary + `dir` — which is the point of the port, and output
   markup/class names are unchanged.
2. The static site's `<html>` carried no favicon and neither does the
   port (the static site has none to port). Adding one later is a
   one-file drop into `src/app/`.
