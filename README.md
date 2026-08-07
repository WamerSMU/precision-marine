# Precision Marine

A one-page service website for Precision Marine, a mobile and dockside marine
service business run by Erik Kozicki, serving Chicago and the greater
Chicagoland area.

The site exists to make the phone number and email obvious, list the seven
approved services accurately, explain mobile and dockside availability, and
present the owner credibly. It is intentionally simple: no database, no
accounts, no CMS, no payments, no booking calendar.

## Authority

[`PRECISION_MARINE_MASTER_SOURCE_OF_TRUTH.md`](./PRECISION_MARINE_MASTER_SOURCE_OF_TRUTH.md)
is the source of truth for this project. It defines the approved business
facts, scope, stack, design direction, asset plan, roadmap, and validation
requirements. Read it before making any change. It outranks starter
templates, generated comments, and assumptions.

[`CLAUDE.md`](./CLAUDE.md) points Claude Code at that document and restates
the phase discipline: work only on the assigned phase, do not work ahead, and
invent no business claims.

## Stack

- **Next.js 16** (App Router, Turbopack as the default dev bundler)
- **React 19**
- **TypeScript** (strict)
- **Tailwind CSS v4**
- **ESLint 9** via flat config

No other runtime dependencies. Icons, animation libraries, form libraries,
analytics, and UI kits require explicit approval in the phase that needs them.

### Tailwind v4 has no config file

There is no `tailwind.config.ts` or `tailwind.config.js`, and none should be
created. Tailwind v4 is CSS-first. All brand tokens are declared in the
`@theme` block in [`app/globals.css`](./app/globals.css):

| Token | Value | Name |
|---|---|---|
| `--color-navy` | `#0B2F59` | Precision Navy |
| `--color-navy-deep` | `#071E33` | Deep Navy |
| `--color-chicago-blue` | `#41B6E6` | Chicago Blue |
| `--color-chicago-red` | `#D22630` | Chicago Red |
| `--color-mist` | `#F4F8FB` | Mist |
| `--color-light-gray` | `#E6EDF2` | Light Gray |
| `--color-steel` | `#667784` | Steel |
| `--color-charcoal` | `#1C2A33` | Charcoal |
| `--font-serif` | `var(--font-lora)` | Lora — headings |
| `--font-sans` | `var(--font-source-sans)` | Source Sans 3 — body |

Declaring a token there generates the matching utilities automatically, so
`--color-navy` yields `bg-navy`, `text-navy`, `border-navy`, and so on.

The only PostCSS wiring is [`postcss.config.mjs`](./postcss.config.mjs),
which loads `@tailwindcss/postcss`.

The site is light with a navy-dominant palette. There is deliberately no
`prefers-color-scheme` dark block — the design must not invert.

### Fonts

Lora (headings) and Source Sans 3 (body, navigation, buttons, service
details) load through `next/font/google`, which ships with Next.js. Do not
add a font package or an external stylesheet link. Both are applied as CSS
variables on the `<html>` element in [`app/layout.tsx`](./app/layout.tsx).

## Running the project

Requires Node.js 20 or newer. Built and verified on Node v24.11.0, npm 11.6.1.

```bash
npm install     # first time only
npm run dev     # development server at http://localhost:3000
npm run lint    # ESLint
npm run build   # production build
npm run start   # serve the production build
```

`next lint` no longer exists in Next.js 16. `npm run lint` invokes ESLint
directly using [`eslint.config.mjs`](./eslint.config.mjs).

## Folder layout

```text
precision-marine/
├── app/
│   ├── favicon.ico          placeholder — real favicon is a later phase
│   ├── globals.css          Tailwind import, @theme brand tokens, base type
│   ├── layout.tsx           fonts, metadata, html lang
│   └── page.tsx             placeholder page
├── components/
│   └── ui/
│       └── Container.tsx    centered max-width layout container
├── config/
│   ├── business.ts          BUSINESS facts and OWNER_BIO
│   ├── navigation.ts        NAV_LINKS
│   └── services.ts          Service type and the seven approved SERVICES
├── public/
│   └── brand/               approved logo files (see below)
├── .gitattributes           forces LF endings; PNG and ICO marked binary
├── CLAUDE.md
├── PRECISION_MARINE_MASTER_SOURCE_OF_TRUTH.md
└── README.md
```

Approved business facts and service copy live in `config/`, not inside
components. Do not duplicate them into JSX.

Sections not yet built — header, hero, services, diagnostics, mobile and
dockside service area, about, contact, footer, and the Talos widget — are
assigned to later phases and will land under `components/layout/`,
`components/sections/`, and `components/integrations/`.

## Brand assets

Eight approved files in [`public/brand/`](./public/brand/), all traced vector
with outlined paths and no embedded font dependency:

```text
precision-marine-logo-navy.svg    precision-marine-logo-navy.png
precision-marine-logo-white.svg   precision-marine-logo-white.png
precision-marine-mark-navy.svg    precision-marine-mark-navy.png
precision-marine-mark-white.svg   precision-marine-mark-white.png
```

- `logo-*` is the full lockup: compass rose above the company name.
- `mark-*` is compass-only, with no wordmark, for the favicon and compact
  placements.
- White variants are white artwork on transparency and are legible **only**
  on dark backgrounds.

Never stretch, distort, redraw, or alter the company name inside the logo.
Prefer SVG where practical and preserve the proportions.

A frozen backup of these assets and the project documents is kept outside the
repository at `C:\Dev\precision-marine-staging`. Do not edit it.

## Known placeholders

Everything below is outstanding and must not be mistaken for final content.

**Photography — all missing, no stock or remote imagery permitted:**

- Hero photo
- Erik photo (about section)
- Chicago waterfront photo (service-area section)
- Service photos for all seven services

**Brand and metadata:**

- Favicon — still the create-next-app default in `app/favicon.ico`
- Open Graph / social-sharing image — the only outstanding brand asset

**Copy and configuration:**

- Final approved hero copy
- Talos script or API instructions
- Talos widget or agent ID
- Talos environment-variable requirements
- Talos placement and opening behavior
- Final domain — deferred; the first deployment uses a Vercel URL

**Deliberately absent, and never to be invented:**

- Customer testimonials
- Prices
- Certifications, insurance, or licensing
- Marina relationships
- Social media links
- A street address, founding year, or years in business

Any of these may only be added after the master document records them as
approved. Claims of dealer status, factory certification, guaranteed
diagnosis, engine rebuilding, warranty work, and emergency or same-day
service are prohibited.

## Deployment

Not yet deployed. The intended path is GitHub, then Vercel on a Vercel URL,
with a custom domain connected later once the deployment is stable.
