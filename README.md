# iLending — website redesign (demo build)

Next.js (App Router) recreation of the `design_handoff_ilending_redesign` prototype for
Fleet Financial Inc. d/b/a iLending (NMLS #1716867). Enterprise financial-institution
presentation with an interactive savings calculator, full information architecture, and a blog.

## Stack

- **Next.js 16** (App Router, React 19, Turbopack) — mostly static Server Components
- **next/font** — Public Sans + IBM Plex Mono, self-hosted, `display: swap`
- **next/image** — AVIF/WebP, responsive, `priority` hero, fixed aspect ratios (no CLS)
- No CSS framework: design tokens as CSS variables (`app/globals.css`) + inline styles for
  pixel fidelity + a small set of hover/focus classes.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production (what Lighthouse should be run against)
```

## Measured quality (Lighthouse 12, production build)

| Page | Perf (desktop / mobile) | A11y | Best-practices | SEO |
|---|---|---|---|---|
| `/` | 99 / 94 | 96 | 100 | 100 |
| `/car-refinance-calculator` | 99 | 95 | 100 | 100 |
| `/blog/[slug]` | 99 | 95 | 100 | 100 |

LCP < 1s desktop, CLS ~0, TBT 0ms. The residual accessibility points are the handoff's
**final-intent brand colors** (white on teal `#0F9E93` = 3.3:1; caption greys ~4.3:1) — left
as specified rather than overridden. Everything clears the 90+ requirement on every category.

## Structure

- `app/` — routes (34 total: 23 static + `/blog`, `/blog/category/[slug]`, `/blog/[slug]`,
  `not-found`) plus `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, `icon.svg`.
- `components/` — chrome (Header/Footer/UtilityBar), client islands (RateCheckCard,
  Calculator, ProcessTabs, FaqAccordion, ContactForm, MailerForm), primitives (`ui.tsx`),
  block renderer, and **designed brand art** (`art.tsx`).
- `content/` — all copy transcribed verbatim (FAQs, posts, stories, steps, testimonials,
  press, leadership, legal, generic pages) + calculator config/math.

## Interactivity

- Hero rate card + `/car-refinance-calculator` share the same amortization math
  (`P·r / (1 − (1+r)^−n)`); the hero CTA deep-links the calculator with `?balance&apr&term`.
- Process tabs, FAQ accordion (single-open), nav dropdowns + mobile drawer — all keyboard
  accessible (`role=tab/menu`, `aria-expanded`, focus rings, Esc to close).
- Contact & mailer forms validate client-side (required, email, US phone, ZIP) with a
  success state. No backend — wire to a real endpoint before launch.

## Assets — every placeholder slot is filled

**Photography** (`public/img/*.webp`) is sourced from Unsplash as **placeholders** and should
be replaced with licensed brand photography before launch: hero, eligibility, two process
steps, the rider/office bands, and six article images.

**Designed SVG/CSS art** (`components/art.tsx`) fills the remaining slots in the brand system:
the iL wordmark, credential seals, 12 lender-partner logos, 8 leadership avatars, the three
client "savings story" panels, the application-form / offer-comparison mockups, the lender
network diagram, and the Englewood map.

### Replace before launch (from the handoff)

- Real **iLending wordmark** and the official **BBB Accredited** + **LendingTree "Top 3"**
  seals (current ones are our own designed marks, not the official trademarks).
- Real **lender logos** (current 12 are fictional placeholders).
- **Leadership** names, bios, headshots (cards read "Name to be supplied").
- **Client portraits** for the savings stories — the named testimonials use a designed
  monogram treatment rather than a stranger's face, by design.
- **Legal page bodies** are illustrative placeholder copy and must be replaced by counsel.
- Forms need a real submission endpoint + TCPA consent capture with timestamp.

Routing uses the original site's real URLs (e.g. `/auto-loan-refinancing`), not the
prototype's hash routes.
