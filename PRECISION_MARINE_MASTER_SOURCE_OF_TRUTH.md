# Precision Marine Website
## Master Source of Truth, Build Specification, and Roadmap

**Document status:** Implementation in progress  
**Current project phase:** Phase 2 — Global Foundation and Asset Organization  
**Primary implementation environment:** VS Code with Claude Code  
**Local build location:** Windows folder outside OneDrive  
**Repository:** To be created locally, then pushed to GitHub  
**Initial hosting:** Vercel  
**Custom domain:** Deferred until the Vercel deployment is stable

---

## 1. Purpose and Authority

This file is the permanent source of truth for the Precision Marine website. It defines the approved business facts, scope, stack, design direction, asset plan, file architecture, workflow, roadmap, validation requirements, and deployment path.

Keep this file at the project root as:

```text
PRECISION_MARINE_MASTER_SOURCE_OF_TRUTH.md
```

A short root-level `CLAUDE.md` must tell Claude Code to read this file before making changes.

This document outranks starter templates, generated comments, assumptions, and temporary prompts. A phase prompt may narrow the work, but it must not contradict this document unless the user explicitly changes the source of truth first.

### Claude Code operating rules

Claude Code must:

1. Read this document before changing the project.
2. Work only on the phase explicitly assigned.
3. Avoid working ahead.
4. Preserve approved business facts and assets.
5. Avoid inventing claims, certifications, prices, testimonials, guarantees, or services.
6. Avoid adding dependencies unless the active phase clearly requires them and the prompt authorizes them.
7. Stop when the assigned phase is complete.
8. Report files created and modified, dependencies added, commands run, validation results, remaining placeholders, and unresolved risks.
9. Flag uncertainty instead of guessing.
10. Never commit secrets.

When a project decision changes, update this document before implementing the change.

---

## 2. Project Summary

Precision Marine needs a clean, professional, one-page service website for boat owners in Chicago and the greater Chicagoland area.

The site should communicate:

- Reliable marine service
- Practical troubleshooting
- Mobile and dockside availability
- Chicago identity and pride
- Nautical expertise
- Easy access to phone, email, and the future Talos widget

The site should feel local, capable, straightforward, and trustworthy.

It should not feel like:

- A generic startup landing page
- A software dashboard
- A yacht brokerage
- A luxury lifestyle magazine
- A sports team website
- A Chicago souvenir website
- A template overloaded with animations

---

## 3. Confirmed Business Information

| Item | Approved information |
|---|---|
| Business name | Precision Marine |
| Owner / technician | Erik Kozicki |
| Phone | (708) 691-3812 |
| Phone link | `tel:+17086913812` |
| Email | service.precisionmarine@gmail.com |
| Email link | `mailto:service.precisionmarine@gmail.com` |
| Service area | Chicago and the greater Chicagoland area |
| Hours | Monday–Friday, 8:00 AM–6:00 PM |
| Service model | Mobile and dockside service |
| Main contact methods | Phone, email, and Talos later |
| Domain | Deferred; use a Vercel URL first |
| Real photos | Pending; use local placeholders initially |

### Approved service list

1. VacuFlush toilets
2. Macerator toilets
3. Bilge pumps
4. Minor electrical issues
5. MerCruiser diagnostics
6. Volvo Penta diagnostics
7. Marine upholstery

Minor display formatting is allowed, such as `VacuFlush Toilet Service` or `Minor Marine Electrical`, but Claude must not add new services or change the meaning of the approved list.

Diagnostics for MerCruiser and Volvo Penta may include repair work that
falls within scope. The site may state that Precision Marine handles many
repairs directly and will say when a job calls for someone else. This does
not authorize claims of dealer status, factory certification, guaranteed
diagnosis, complete engine rebuilding, or warranty work.

### Approved service descriptions

VacuFlush Toilet Service — Vacuum loss, a weak or incomplete flush, a pump that keeps cycling, or odor working back into the cabin. Service covers the vacuum generator, pump, valves, seals, and lines.

Macerator Toilet Service — Macerator systems clog, run without pumping, or stop running altogether. Service covers the pump and motor, discharge lines, and the connections between them.

Bilge Pumps — Bilge pumps tend to fail without announcing it. Service covers testing and replacement, float switch problems, wiring faults, and blocked or leaking discharge lines.

Minor Marine Electrical — Routine electrical maintenance and the faults that come with it: corroded terminals and connections, batteries and charging systems, navigation and cabin lighting, blown fuses and tripped breakers, failed switches, and accessory circuits that work intermittently or not at all.

MerCruiser Diagnostics — Rough running, hard starting, overheating, or an alarm no one has traced yet. Precision Marine diagnoses MerCruiser systems and handles many repairs directly, and will tell you plainly when a job calls for someone else.

Volvo Penta Diagnostics — The same approach for Volvo Penta systems: work through the symptoms, test what's testable, and take on the repair when it's within scope.

Marine Upholstery — Cracked, faded, or torn seating and cushions. Repair and replacement using materials built for sun, water, and regular use.

### Provisional diagnostics copy — pending owner review

Diagnostics

Not every problem announces itself. An alarm with no obvious cause, rough
running that comes and goes, overheating that only shows up under load —
these take working through rather than guessing at.

Precision Marine runs diagnostics on MerCruiser and Volvo Penta systems:
work through the symptoms, test what can be tested, and narrow it down to
an actual cause instead of a list of possibilities.

Many repairs get handled directly. When a job calls for someone else,
you'll hear that plainly rather than after the fact.

NOTE — PROVISIONAL CONTENT REQUIRING OWNER VERIFICATION
The three example symptoms above — an alarm with no obvious cause, rough
running that comes and goes, and overheating under load — were written as
plausible illustrations, not supplied by the owner. They must be confirmed
or replaced with real symptoms before launch. The remaining claims derive
from already-approved content: the two engine brands, diagnosis including
in-scope repair, and the owner's straightforward communication. No
diagnostic equipment, scan tool, software, credential, or turnaround time
is claimed, and none may be added without approval.

### Approved owner positioning

The website may use this restrained draft:

> Led by Erik Kozicki, Precision Marine brings hands-on experience from servicing more than 600 boats. Erik is known for practical troubleshooting, straightforward communication, and focused service that helps boat owners address problems without unnecessary confusion.

Allowed positioning:

- More than 600 boats serviced
- Hands-on marine service experience
- Practical troubleshooting
- Straightforward communication
- Familiarity with common onboard systems
- Focused, responsive service

Prohibited unless later verified:

- Certified or factory trained
- Authorized dealer
- Licensed marine engineer
- Insured or bonded
- Emergency or same-day service
- Guaranteed repair or turnaround
- Warranty-backed work
- A specific number of years in business
- Claims of being the best, fastest, or cheapest

---

## 4. Goals and Non-Goals

### Goals

The website should:

- Make the phone number obvious and tappable
- Make the email obvious and usable
- Clearly list all approved services
- Explain mobile and dockside availability
- Establish Chicago and Chicagoland coverage
- Present Erik credibly
- Use the approved Precision Marine logo
- Work especially well on phones
- Load quickly
- Be simple to maintain
- Deploy cleanly through GitHub and Vercel
- Leave a clean path for Talos integration
- Leave a clean path for a future custom domain

### Non-goals for the first version

The initial project does not need:

- A database
- User accounts or authentication
- A customer portal
- Online payments or e-commerce
- A booking calendar
- A CMS
- Supabase, Firebase, Prisma, Redux, or Redis
- A separate backend or Express server
- A blog
- Pricing tables
- Unprovided testimonials
- A complex gallery
- Analytics unless explicitly approved
- A custom domain during the first deployment

Keep the build basic and controlled.

---

## 5. Approved Technical Stack

The stack should remain close to the simple React and Tailwind approach used in the Sankofa project.

### Core

- Next.js 16
- React
- TypeScript
- Tailwind CSS v4
- Next.js App Router
- ESLint

Tailwind CSS v4 is CSS-first and has no JavaScript or TypeScript
configuration file. Do not create tailwind.config.ts or tailwind.config.js.
All brand color, typography, and spacing tokens are declared as CSS custom
properties inside the @theme block in app/globals.css. Next.js 16 uses
Turbopack as the default development bundler, and `next lint` no longer
exists — `npm run lint` invokes ESLint directly via eslint.config.mjs.

### Local development

- VS Code
- Claude Code
- Node.js
- npm
- Git

### Deployment

- GitHub
- Vercel

### Later integration

- Talos widget or API integration

### Dependency rule

Do not add third-party libraries during scaffolding unless they are part of the standard Next.js setup. Icons, animations, form libraries, validation packages, analytics, and UI kits require explicit approval when a later phase actually needs them.

---

## 6. Local Workspace and OneDrive Rules

The project must be built locally outside OneDrive.

Recommended locations:

```text
C:\Projects\precision-marine
```

or:

```text
C:\Dev\precision-marine
```

Avoid:

```text
C:\Users\<username>\OneDrive\...
```

Also be cautious with `Documents`, because Windows may redirect it into OneDrive.

Before scaffolding, verify the current folder in the VS Code PowerShell terminal:

```powershell
Get-Location
node --version
npm --version
git --version
```

The returned path must not contain `OneDrive`.

Claude Code must not:

- Create the app inside OneDrive
- Initialize a second Next.js app inside the first app
- Create `precision-marine\precision-marine`
- Delete this source-of-truth file
- Delete approved logo assets
- Move the repository without instruction
- Run destructive commands without explaining them
- Reset Git history without explicit approval

Recommended local folder and GitHub repository name:

```text
precision-marine
```

---

## 7. Target Project Structure

This is the intended end-state structure. Do not create every empty file during scaffolding.

```text
precision-marine/
├── app/
│   ├── globals.css
│   ├── icon.svg
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── page.tsx
├── components/
│   ├── integrations/
│   │   └── TalosWidget.tsx
│   ├── layout/
│   │   ├── Footer.tsx
│   │   └── Header.tsx
│   ├── sections/
│   │   ├── AboutSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── DiagnosticsSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ServiceAreaSection.tsx
│   │   └── ServicesSection.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Container.tsx
│       └── SectionHeading.tsx
├── config/
│   ├── business.ts
│   ├── navigation.ts
│   └── services.ts
├── public/
│   ├── brand/
│   ├── icons/
│   └── images/
│       ├── about/
│       ├── chicago/
│       ├── hero/
│       └── services/
├── .env.example
├── .gitignore
├── CLAUDE.md
├── PRECISION_MARINE_MASTER_SOURCE_OF_TRUTH.md
├── README.md
├── package.json
└── standard Next.js configuration files
```

The installed Next.js version may use slightly different standard config filenames. Follow the standard scaffold rather than forcing obsolete filenames.

---

## 8. Asset Strategy and Manifest

Visual assets are managed project files, not improvised decoration.

### Asset categories

1. Brand assets
2. Business photography
3. Chicago photography
4. Service imagery
5. Placeholder assets
6. Icons
7. Favicon and social-sharing assets

### Required brand assets

The project should eventually contain:

```text
public/brand/precision-marine-logo-navy.svg
public/brand/precision-marine-logo-navy.png
public/brand/precision-marine-logo-white.svg
public/brand/precision-marine-logo-white.png
public/brand/precision-marine-mark-navy.svg
public/brand/precision-marine-mark-navy.png
public/brand/precision-marine-mark-white.svg
public/brand/precision-marine-mark-white.png
```

The approved logo direction is:

- Compass rose
- Company name underneath
- Clean navy treatment
- Transparent background
- Sharp scalable SVG
- PNG fallback

Use the full logo where space permits. A compass-only mark may later be created for the favicon, compact mobile placements, and social contexts.

### Placeholder folders and expected filenames

```text
public/images/hero/hero-placeholder.jpg
public/images/about/erik-placeholder.jpg
public/images/chicago/chicago-waterfront-placeholder.jpg
public/images/services/vacuflush-placeholder.jpg
public/images/services/macerator-placeholder.jpg
public/images/services/bilge-pump-placeholder.jpg
public/images/services/electrical-placeholder.jpg
public/images/services/mercruiser-placeholder.jpg
public/images/services/volvo-penta-placeholder.jpg
public/images/services/upholstery-placeholder.jpg
```

### Asset rules

Claude Code must:

- Use SVG for the logo whenever practical
- Preserve logo proportions
- Never stretch, distort, or casually redraw the logo
- Never alter the company name inside the logo
- Keep transparent backgrounds where intended
- Use meaningful filenames
- Prefer local files over random remote URLs
- Treat placeholders as temporary
- Document every placeholder that must be replaced
- Avoid putting important text inside photographs
- Use Next.js image handling when appropriate
- Add useful alt text
- Avoid copyrighted images that have not been approved
- Avoid misleading use of other companies' boats or logos

During early phases, use neutral local placeholders or styled blocks. Do not pull random stock imagery into the production code without approval.

### Current asset manifest

| Asset | Status | Intended use |
|---|---|---|
| Full navy SVG logo | Approved / available | Header, hero, light backgrounds |
| Full navy PNG logo | Approved / available | Fallback and export use |
| Full white SVG logo | Approved / available | Dark backgrounds |
| Full white PNG logo | Approved / available | Fallback on dark backgrounds |
| Compass-only navy mark | Approved / available | Favicon and compact placements |
| Compass-only white mark | Approved / available | Compact placement on dark backgrounds |
| Hero photo | Placeholder | Hero visual |
| Erik photo | Placeholder | About section |
| Chicago waterfront photo | Placeholder | Service-area section |
| Service photos | Placeholder | Service cards or supporting visuals |
| Social-sharing image | Needed later | Open Graph preview |
| Favicon | Needed later | Browser tab |

All brand assets are traced vector with outlined paths and no embedded
font dependency. Available files in public/brand/:
precision-marine-logo-navy.svg, precision-marine-logo-navy.png,
precision-marine-logo-white.svg, precision-marine-logo-white.png,
precision-marine-mark-navy.svg, precision-marine-mark-navy.png,
precision-marine-mark-white.svg, precision-marine-mark-white.png
The white variants are white artwork on transparency and are legible only
on dark backgrounds. The mark variants are compass-only, with no wordmark.

Note on the Erik photo: the about section built in Phase 7 deliberately
contains no photo, image placeholder, or reserved photo slot, because a
single empty block on a section about a person reads as broken rather than
pending. Adding the photo will therefore require a layout change to that
section rather than a drop-in replacement of an existing slot. This differs
from the service photos, which do have 4:3 placeholder blocks reserved and
can be swapped in directly.

Note on the Chicago waterfront photo: the same applies. The service-area
section built in Phase 8 contains no photo, map, coverage illustration, or
reserved visual slot, so adding the waterfront photo will require a layout
change to that section rather than a drop-in replacement. Only the seven
service photos have slots reserved for them.

---

## 9. Brand and Design Direction

The site should combine:

- Nautical identity
- Chicago identity
- Precision and reliability
- Practical marine service
- Strong mobile usability

Visual priority:

1. Precision Marine brand
2. Nautical service identity
3. Chicago pride
4. Clear contact actions

Chicago should support the brand, not overwhelm it.

### Color system

```text
Precision Navy: #0B2F59
Deep Navy:      #071E33
Chicago Blue:   #41B6E6
Chicago Red:    #D22630
White:          #FFFFFF
Mist:           #F4F8FB
Light Gray:     #E6EDF2
Steel:          #667784
Charcoal:       #1C2A33
```

Rules:

- Navy is dominant.
- White and light neutrals support readability.
- Chicago blue may appear in bands, dividers, links, or accents.
- Chicago red is restrained and should not dominate large backgrounds.
- Avoid unrelated blues, neon aqua, tropical palettes, and luxury gold.
- Maintain strong contrast.

### Chicago design language

Approved elements:

- Light-blue horizontal bands
- Restrained red accents
- Four six-pointed Chicago stars used carefully
- Lake Michigan or harbor imagery
- Subtle skyline references
- Local service-area language

Avoid:

- Sports logos or team imitation
- Heavy skyline silhouettes in every section
- Souvenir-style graphics
- Repeating Chicago stars everywhere
- Making Chicago identity stronger than the marine brand

The guiding principle is:

> Nautical service brand first, Chicago confidence second.

### Approved Chicago hero treatment

The hero section carries a Chicago flag band at its base, rendered as
correct flag anatomy rather than as decorative reference:

- A Chicago Blue horizontal stripe at the top of the band
- A white field beneath it containing the four six-pointed Chicago flag
  stars in Chicago Red, evenly spaced and horizontally centered
- A Chicago Blue horizontal stripe at the bottom of the band

The upper blue stripe functions as the waterline. A powerboat silhouette
in white sits on that stripe, with the hull slightly overlapped by the
stripe so it reads as floating rather than hovering.

The bob is a vertical translation of approximately 8 pixels combined with
a rotation of roughly 1.3 degrees each way, over approximately 4.4 seconds,
eased in and out. The rotation carries more of the effect than the
translation. The hull must be overlapped by the upper blue stripe so the
motion reads against a fixed waterline.

The amplitude above is the desktop value. Scale it down proportionally at
smaller breakpoints so the motion stays proportional to the rendered boat.
The motion must read as a boat at rest on water, not as an animation. This
animation must be disabled under prefers-reduced-motion: reduce.

The boat must be a powerboat or cruiser silhouette. It must not be a
sailboat. Precision Marine services sterndrive and inboard powerboats,
and a sailboat would misrepresent the customer base.

The boat carries a short mast flying a Chicago flag, streaming aft. The
flag is rendered as correct flag anatomy in miniature: white field, two
Chicago Blue horizontal stripes, and four six-pointed Chicago Red stars in
the band between them. The mast flag and the flag band at the hero base
serve different purposes — the band identifies the city at a glance, the
mast flag is a detail rewarding closer attention.

Constraints on this treatment:

- It is confined to the hero section only. No other section uses the flag
  band, the stars, or any animated element.
- The section immediately below the hero must be white or near-white, so
  it does not fight the white flag band.
- Chicago Red is reserved for the four flag stars and for the hero's primary
  phone call-to-action. The header's phone action is secondary and uses
  Chicago Blue. Chicago Red appears nowhere else on the site.
- The four stars are the six-pointed Chicago flag star, not the compass
  rose and not a five-pointed star.
- No city seal, no sports team marks, no team colors, and no other
  municipal or licensed imagery. The 1917 city flag is public domain;
  team marks are not and are prohibited.
- All flag geometry is inline SVG. Do not add an icon or graphics
  dependency, and do not use a remote or stock image.

### Typography

Use clean, readable typography:

- A restrained serif may add nautical character to selected headings.
- A clean sans-serif should handle body text, navigation, buttons, and service details.
- Avoid pirate-style fonts, ultra-thin text, and excessive uppercase copy.
- Keep the phone number, email, and navigation highly legible.

Approved fonts: Lora for headings and Source Sans 3 for body text,
navigation, buttons, and service details. Both load through
next/font/google. Do not add a font package or an external stylesheet link.

---

## 10. Content Tone and Status

The writing should be direct, practical, professional, local, confident, and easy to understand.

Avoid:

- Corporate filler
- Overpromising
- Fake urgency
- Unverified claims
- “Industry-leading solutions” language
- Excessive exclamation points
- Long paragraphs
- Unexplained technical jargon

Preferred direction:

> Straightforward marine service for Chicago boat owners.

### Content status inventory

| Content | Status |
|---|---|
| Business name | Approved |
| Owner name | Approved |
| Phone number | Approved |
| Email | Approved |
| Service area | Approved |
| Hours | Approved |
| Mobile service | Approved |
| Dockside service | Approved |
| Service names | Approved |
| More than 600 boats serviced | Approved |
| Owner biography | Draft approved for use |
| Service descriptions | Approved |
| Customer testimonials | Missing; do not invent |
| Prices | Missing; do not invent |
| Certifications | Missing; do not invent |
| Domain | Deferred |
| Real photos | Missing; placeholders required |
| Talos details | Pending |

---

## 11. One-Page Site Architecture

Proposed section order:

1. Header
2. Hero
3. Services overview
4. Full services
5. Diagnostics focus
6. About Erik
7. Mobile and dockside service
8. Chicago and greater Chicagoland service area
9. Contact
10. Talos widget
11. Footer

Claude must not rearrange the approved order without instruction.

### Navigation

Recommended links:

- Home
- Services
- Diagnostics
- About
- Service Area
- Contact

Primary header action:

```text
Call (708) 691-3812
```

On mobile, the phone action must remain easy to reach. The future Talos widget must not cover it.

### Hero direction

The first screen should immediately communicate:

- Marine service
- Chicago coverage
- Mobile and dockside availability
- A clear contact action

Draft message direction:

```text
Marine Service Across Chicago and Chicagoland
```

Draft supporting direction:

> Mobile and dockside support for marine toilets, bilge pumps, minor electrical issues, engine diagnostics, and upholstery.

Primary action: `Call Now`  
Secondary action: `Email Precision Marine`  
A later third action may open Talos.

### Service presentation

Service information should live in one configuration file, preferably:

```text
config/services.ts
```

A practical shape is:

```ts
type Service = {
  title: string;
  description: string;
  image?: string;
  icon?: string;
};
```

Do not repeat hardcoded service data across components.

### Diagnostics positioning

MerCruiser and Volvo Penta diagnostics should receive distinct visibility. The site may say Precision Marine provides diagnostics for those systems, but it must not imply authorized-dealer status, factory certification, guaranteed diagnosis, complete engine rebuilding, or warranty work.

### Mobile, dockside, and service-area positioning

The site should clearly state that Precision Marine offers mobile and dockside service across Chicago and the greater Chicagoland area. Do not promise service at every marina, a precise service radius, or emergency availability unless later confirmed.

### Contact strategy

Primary contact methods:

1. Phone
2. Email
3. Talos later

Phone and email should appear in the header, hero, contact section, and footer where appropriate. A traditional contact-form backend is not required for the initial version.

---

## 12. Talos Integration Rules

Talos will be integrated in a later phase.

Current rules:

- Talos supplements phone and email; it does not replace them.
- It should load without blocking the page.
- It must work on mobile.
- It must not cover navigation or call buttons.
- It should fail gracefully.
- Secrets must not be committed to GitHub.
- Do not build a fake Talos integration.

Wait for:

- Script, package, or API instructions
- Widget or agent ID
- Public configuration
- Private keys, if any
- Desired opening behavior
- Desired position
- Desired intake questions

Environment rules:

- Private keys belong in `.env.local`.
- `.env.local` must stay ignored by Git.
- Only safe browser identifiers may use `NEXT_PUBLIC_`.
- Non-secret variable names belong in `.env.example`.
- Production values belong in Vercel environment settings.

---

## 13. Responsive, Accessibility, Performance, and SEO Requirements

### Responsive design

The website must work on small phones, large phones, tablets, laptops, and desktops. Mobile is the priority.

Requirements:

- No horizontal scrolling
- Comfortable tap targets
- Working phone links
- Usable navigation
- No heading overflow
- Cleanly stacked service cards
- Preserved image ratios
- A readable logo
- Chicago details that do not create clutter
- Talos that does not block important controls

### Accessibility

- Semantic HTML
- One clear page-level `h1`
- Logical heading order
- Keyboard-accessible navigation
- Visible focus states
- Useful alt text
- Sufficient contrast
- Clear button and link labels
- No information conveyed only through color
- Respect reduced-motion preferences
- No autoplay or flashing effects

### Performance

- Avoid unnecessary dependencies
- Avoid large background video
- Optimize images
- Use local assets
- Avoid blocking third-party scripts
- Keep animations limited
- Use server components by default where practical
- Use client components only when interactivity requires them

### SEO foundation

Include:

- Page title
- Meta description
- Open Graph basics
- Favicon
- Business name
- Service-area language
- Clear headings
- Descriptive alt text
- Crawlable phone and email information

Draft title:

```text
Precision Marine | Mobile Marine Service in Chicago
```

Draft meta description:

```text
Precision Marine provides mobile and dockside service across Chicago and greater Chicagoland, including marine toilet service, bilge pumps, minor electrical work, diagnostics, and upholstery.
```

Do not add fake address data or unsupported structured data.

---

## 14. Git and Deployment Rules

Initialize Git locally after scaffolding. Use `main` unless there is a reason not to.

Suggested phase-based commit style:

```text
chore: scaffold precision marine site
feat: add global brand foundation
feat: build responsive header
feat: add hero section
```

Do not commit:

- `.env.local`
- API secrets
- Temporary downloads
- Build output
- Unnecessary editor files

### Intended deployment workflow

1. Build locally in VS Code.
2. Review each phase.
3. Commit stable phases.
4. Push to GitHub.
5. Connect the repository to Vercel.
6. Deploy to a Vercel URL.
7. Test production behavior.
8. Add Talos production configuration.
9. Connect a custom domain later.

The custom domain is not part of the initial deployment phase.

---

# 15. Controlled Development Roadmap

Every phase must contain:

- Objective
- Prerequisites
- Allowed work
- Out of scope
- Expected files
- Acceptance criteria
- Validation
- Stop condition

Claude Code must stop at the end of each phase and wait for review.

---

## Phase 0 — Manual Workspace Preparation

### Objective

Create a safe local workspace outside OneDrive.

### Prerequisites

- VS Code installed
- Claude Code available
- Node.js installed
- npm installed
- Git installed

### Manual work

1. Create `C:\Projects\precision-marine` or another approved non-OneDrive path.
2. Open that exact folder in VS Code.
3. Run:

```powershell
Get-Location
node --version
npm --version
git --version
```

4. Confirm the path does not contain `OneDrive`.
5. Add this master file.
6. Add `CLAUDE.md`.
7. Add the approved logo files.

### Out of scope

- No Next.js scaffold
- No components
- No design
- No deployment

### Acceptance criteria

- Folder exists outside OneDrive
- VS Code is open at the correct root
- Node.js, npm, and Git work
- Master file and `CLAUDE.md` are present
- Logo files are present

### Stop condition

Do not scaffold until every check passes.

---

## Phase 1 — Scaffolding Only

### Objective

Create a clean Next.js project in the current folder.

### Prerequisites

Phase 0 is complete and the current path is verified.

### Allowed work

- Initialize Next.js in the current directory
- Enable TypeScript
- Enable Tailwind CSS
- Enable ESLint
- Use App Router
- Use the standard source layout chosen during setup
- Confirm the development server runs
- Confirm linting works
- Initialize Git if needed

### Out of scope

- No Precision Marine design
- No custom header or hero
- No services section
- No Talos
- No extra libraries
- No image downloads
- No major copywriting
- No deployment

### Acceptance criteria

- Installation completes
- `npm run dev` starts
- Starter page opens locally
- `npm run lint` passes
- Master file and logo assets remain intact
- No nested duplicate project folder exists
- No unnecessary dependencies were added

### Validation

```powershell
npm run dev
npm run lint
git status
```

### Stop condition

Stop after the clean scaffold is confirmed.

---

## Phase 2 — Global Foundation and Asset Organization

### Objective

Replace generic starter content with the controlled Precision Marine foundation.

### Allowed work

- Remove generic starter page content
- Create approved base folders
- Place logo files in `public/brand`
- Add `config/business.ts`
- Add `config/services.ts`
- Add `config/navigation.ts`
- Establish CSS variables and base typography
- Establish a layout container
- Add minimal metadata
- Add placeholder conventions
- Add a useful `README.md`

### Out of scope

- No final header, hero, service cards, or Talos
- No large animations
- No final photography
- No deployment

### Expected files

```text
app/globals.css
app/layout.tsx
app/page.tsx
config/business.ts
config/services.ts
config/navigation.ts
components/ui/Container.tsx
public/brand/*
README.md
```

### Acceptance criteria

- Approved business facts live in configuration
- Service data lives in one configuration file
- Base colors and typography are established
- Logo assets load
- Generic starter copy is gone
- No broken imports
- The page remains intentionally simple

### Validation

```powershell
npm run lint
npm run build
```

### Stop condition

Stop before building major sections.

---

## Phase 3 — Header and Navigation

### Objective

Build the responsive site header.

### Allowed work

- Logo placement
- Desktop navigation
- Mobile navigation
- Phone call action
- Keyboard accessibility
- A restrained Chicago accent

### Out of scope

- No hero, service cards, Talos, or complex animation

### Expected files

```text
components/layout/Header.tsx
```

The mobile navigation panel lives within `Header.tsx` rather than as a separate component. `Header.tsx` is a single client component holding the toggle state, the desktop navigation, and the mobile panel, which satisfies all Phase 3 acceptance criteria.

### Acceptance criteria

- Logo is sharp and undistorted
- Navigation works
- Phone button uses the correct number
- Mobile menu works
- Keyboard navigation works
- Header is readable at common widths

### Validation

Test mobile widths and keyboard interaction, then run lint and build.

### Stop condition

Stop after header approval.

---

## Phase 4 — Hero Section

### Objective

Build the primary first-screen message.

### Allowed work

- Hero heading and supporting copy
- Phone and email actions
- Local placeholder visual
- Nautical and Chicago styling
- Mobile layout

### Out of scope

- No service grid, about section, Talos, or unapproved final photography

### Expected files

```text
components/sections/HeroSection.tsx
```

### Acceptance criteria

- Value proposition is clear
- Chicago service area is visible
- Mobile and dockside service are visible
- Phone and email actions work
- Placeholder is clearly temporary
- Mobile layout works

### Stop condition

Stop after hero review.

---

## Phase 5 — Services Section

### Objective

Present all seven approved services clearly.

The services section immediately follows the hero. It must have a white or near-white background, per the Chicago hero treatment constraint in Section 9, so it does not fight the white field of the hero's flag band.

### Allowed work

- Service cards
- Short restrained descriptions
- Local placeholders
- Responsive layout
- Data mapped from `config/services.ts`

### Out of scope

- No new services, pricing, guarantees, testimonials, or unrelated offerings

### Expected files

```text
components/sections/ServicesSection.tsx
```

### Acceptance criteria

All approved services appear accurately and are sourced from the shared configuration. The section background is white or near-white.

### Stop condition

Stop after service content and layout approval.

---

## Phase 6 — Diagnostics Section

### Objective

Give MerCruiser and Volvo Penta diagnostics focused visibility.

### Allowed work

- Dedicated diagnostics copy
- Diagnostic placeholder visual
- Contact action

### Out of scope

- No dealer, certification, warranty, engine-rebuild, or guarantee claims

### Expected files

```text
components/sections/DiagnosticsSection.tsx
```

### Acceptance criteria

- Both brands are named correctly
- Copy remains accurate and restrained
- Contact action works
- Section is distinct without dominating the page

### Stop condition

Stop after diagnostics review.

---

## Phase 7 — About Erik

### Objective

Build trust around Erik's experience.

### Allowed work

- Approved biography
- More than 600 boats serviced
- Owner placeholder image
- Practical trust language

### Out of scope

- No invented credentials, timeline, quote, or badges

### Expected files

```text
components/sections/AboutSection.tsx
```

### Acceptance criteria

- Erik's name is correct
- The 600-plus-boats statement is accurate
- Copy is flattering but credible
- Placeholder is clearly temporary

### Stop condition

Stop after about-section review.

---

## Phase 8 — Mobile, Dockside, and Service Area

### Objective

Explain how and where Precision Marine works.

### Allowed work

- Mobile and dockside messaging
- Chicago and greater Chicagoland coverage
- Chicago waterfront placeholder
- Restrained Chicago-inspired details

### Out of scope

- No unsupported marina list, exact service radius, emergency availability, or map integration

### Expected files

```text
components/sections/ServiceAreaSection.tsx
```

### Acceptance criteria

- Mobile and dockside are both clear
- Chicago and Chicagoland are named
- Chicago pride is visible but controlled
- No unsupported coverage promises appear

### Recorded divergence

The built section satisfies the mobile, dockside, and service-area content
criteria, and carries a single thin Chicago Blue rule as its restrained
Chicago accent. It deliberately omits the waterfront placeholder visual
listed under Allowed work, because no real imagery exists and an empty
block would read as broken rather than pending. A photo or other visual may
be added later as a scoped change once real imagery is available.

### Stop condition

Stop after service-area review.

---

## Phase 9 — Contact Section

### Objective

Make direct contact simple.

### Allowed work

- Phone
- Email
- Hours
- Service area
- Mobile and dockside reminder
- Clear links or buttons

### Out of scope

- No form backend, booking system, fake confirmation flow, or Talos yet

### Expected files

```text
components/sections/ContactSection.tsx
```

### Acceptance criteria

- Phone, email, hours, and service area are correct
- Tap-to-call works
- Email link works
- Mobile layout is clear

### Recorded divergence

The built contact section carries the phone action, the email action, and
the hours, all sourced from configuration. It deliberately omits the
service area and the mobile and dockside reminder listed under Allowed
work, because the service-area section sits directly above it and
repeating those facts immediately below their own section would be
redundant. Service area and service model remain correct and present on
the page, one section earlier.

### Stop condition

Stop after contact review.

---

## Phase 10 — Footer and Full Page Assembly

### Objective

Complete the one-page structure.

### Allowed work

- Footer
- Final approved section order
- Repeated contact details
- Copyright line
- Internal navigation links
- Full-page spacing review

### Out of scope

- No Talos, deployment, custom domain, or analytics

### Expected files

```text
components/layout/Footer.tsx
app/page.tsx
```

### Acceptance criteria

- All approved sections appear
- Navigation targets work
- Footer information is accurate
- Placeholders are not mistaken for final assets
- Page flow feels intentional

### Stop condition

Stop after full-page review.

---

## Phase 11 — Talos Integration

### Objective

Add the real Talos widget using supplied instructions.

### Prerequisites

Talos documentation, identifiers, environment-variable requirements, and desired behavior have been supplied.

### Allowed work

- Real Talos script or API integration
- Environment variables
- Loading strategy
- Fallback behavior
- Widget positioning
- `.env.example` updates

### Out of scope

- No fake integration, committed secrets, unrelated chatbot, or replacement of phone and email

### Expected files

```text
components/integrations/TalosWidget.tsx
.env.example
```

Other files may be changed only when the real integration requires it.

### Acceptance criteria

- Talos loads
- Phone and email remain visible
- Widget does not block mobile actions
- Secrets are not committed
- Failure does not break the site
- Production setup steps are documented

### Stop condition

Stop after Talos testing.

---

## Phase 12 — Responsive and Accessibility Review

### Objective

Review the entire site across devices and interaction methods.

### Allowed work

- Fix spacing, overflow, scaling, keyboard behavior, focus states, alt text, motion, and contrast

### Out of scope

- No redesign, new sections, new services, or unapproved dependencies

### Acceptance criteria

- Works on mobile, tablet, and desktop
- No horizontal scrolling
- Navigation is usable
- Contact links are easy to tap
- Focus states are visible
- Headings are logical
- Contrast is acceptable

### Stop condition

Stop after the review report and approved fixes.

---

## Phase 13 — SEO, Performance, and Content Audit

### Objective

Prepare the site for production.

### Allowed work

- Final metadata
- Open Graph basics
- Favicon
- Image optimization
- Copy accuracy review
- Placeholder audit
- Build cleanup
- Basic performance improvements

### Out of scope

- No custom domain, paid SEO tooling, invented business schema, or analytics unless approved

### Acceptance criteria

- Production build passes
- Metadata is accurate
- Business facts are correct
- No fake claims or broken links remain
- No unresolved console errors
- Placeholder list is documented
- Images are reasonably optimized

### Validation

```powershell
npm run lint
npm run build
```

### Stop condition

Stop after production-readiness review.

---

## Phase 14 — GitHub and Vercel Deployment

### Objective

Push the stable site to GitHub and deploy through Vercel.

### Allowed work

- Final Git review
- Commit stable code
- Create or connect the GitHub repository
- Push `main`
- Connect Vercel
- Add environment variables
- Deploy and test the production URL

### Out of scope

- No custom domain, DNS changes, or major redesign during deployment

### Acceptance criteria

- GitHub repository is current
- Vercel deployment succeeds
- Production URL loads
- Talos works if configured
- Phone and email work
- Mobile layout works
- No secrets are exposed
- Production console is clean

### Stop condition

Stop after the Vercel URL is approved.

---

## Phase 15 — Custom Domain Later

### Objective

Connect the selected domain to the existing Vercel project.

### Prerequisites

- Domain selected and purchased
- Vercel deployment stable
- DNS access available

### Allowed work

- Add domain in Vercel
- Configure DNS
- Set primary domain
- Add redirects if needed
- Verify HTTPS
- Recheck metadata and Talos origin settings

### Acceptance criteria

- Domain resolves
- HTTPS works
- Redirect behavior is correct
- Talos works on the final domain
- Links and metadata use the final domain

---

## 16. Claude Code Phase Prompt Template

Every Claude Code prompt should include:

1. The active phase number and title
2. A direction to read this document first
3. A statement that only the active phase is authorized
4. Allowed work
5. Prohibited work
6. Expected files
7. Validation commands
8. Required completion report
9. A direction to stop after the phase

Claude Code must end each phase with:

```text
Phase completed:
Files created:
Files modified:
Dependencies added:
Commands run:
Validation results:
Remaining placeholders:
Questions or risks:
```

---

## 17. Definition of Done

The initial website is complete when:

- Source code is in GitHub
- The site is deployed on Vercel
- The custom domain remains optional and deferred
- The logo is sharp
- The site is responsive
- The design is nautical and Chicago-inspired
- Chicago pride is visible but restrained
- All seven approved services are present
- Erik is presented accurately
- More than 600 boats serviced is included
- Phone and email work
- Hours are correct
- Mobile and dockside service are clear
- Chicago and greater Chicagoland coverage are clear
- Talos is correctly integrated when its documentation is supplied
- No secrets are committed
- No invented claims remain
- Placeholders are clearly documented
- Lint and production build pass
- The site works on mobile and desktop

---

## 18. Open Items

Still needed later:

- Final domain
- Real hero photograph
- Real Erik photograph
- Real service photographs
- Favicon
- Open Graph image
- Final approved hero copy
- Verify or replace the three provisional diagnostic symptoms in the
  Diagnostics section with symptoms confirmed by the owner.
- Talos script or API instructions
- Talos widget or agent ID
- Talos environment-variable requirements
- Talos placement and opening behavior
- Verified certifications, insurance, or licensing, if any
- Customer testimonials, if any
- Marina relationships, if any
- Social media links, if any

These must remain pending until supplied.

---

## 19. Current Next Step

Phases 0 through 7 are complete.

Phase 1 produced a clean Next.js scaffold at `C:\Dev\precision-marine` with TypeScript, Tailwind CSS v4, ESLint, and the App Router on branch `main`. The source-of-truth file, `CLAUDE.md`, and the eight approved brand assets now live in the project root and in `public/brand/`.

Phase 2 established the global foundation: brand tokens in the `@theme` block of `app/globals.css`, Lora and Source Sans 3 loaded through `next/font/google`, approved metadata, the `config/business.ts`, `config/services.ts`, and `config/navigation.ts` files, `components/ui/Container.tsx`, a placeholder page, a rewritten `README.md`, and a `.gitattributes` file enforcing LF endings. Generic starter content and unused starter assets are gone.

Phase 3 built `components/layout/Header.tsx`, a single client component holding the logo, the navigation sourced from `NAV_LINKS`, the approved phone action, and the mobile navigation panel. The desktop navigation switches on at the `lg` breakpoint.

Phase 4 built `components/sections/HeroSection.tsx` with the approved Chicago hero treatment: the flag band, the powerboat silhouette flying a Chicago flag, and the red primary phone call to action.

Phase 5 built `components/sections/ServicesSection.tsx`, seven cards mapped from `config/services.ts` with 4:3 placeholder blocks awaiting real photography.

Phase 6 built `components/sections/DiagnosticsSection.tsx` as a positioning section on navy, carrying provisional copy that still requires owner verification.

Phase 7 built `components/sections/AboutSection.tsx` on white, using the approved owner biography from config, with no photo slot.

Phase 8 built `components/sections/ServiceAreaSection.tsx` on navy, stating the approved service model, service area, and hours from `config/business.ts` with a single Chicago Blue rule as its restrained accent.

Phase 9 built `components/sections/ContactSection.tsx` on white, with phone and email actions and the hours, all from config. No contact form, address, or map.

Phase 10 built `components/layout/Footer.tsx`, rendered outside `<main>` as a footer landmark, carrying the compass mark, the business name, phone and email actions, service area, hours, and a computed copyright year.

The one-page structure is now complete: header, hero, services, diagnostics, about, service area, contact, and footer. `npm run lint` and `npm run build` pass.

Phases 0 through 10 are complete. The current next step is **Phase 11 — Talos Integration**.

Phase 11 is blocked until the Talos script or API instructions, widget or agent ID, environment-variable requirements, and desired placement and opening behaviour are supplied. Do not build a placeholder or fake integration in the meantime.

Create a separate tightly scoped Claude Code prompt for Phase 11 once that documentation exists.

---

## 20. Revision Log

### Version 1.0

Initial master source of truth and roadmap created with:

- Confirmed business facts
- Approved services
- Technical stack
- OneDrive-safe local workflow
- Asset strategy and manifest
- Nautical and Chicago design rules
- Project architecture
- Talos boundaries
- Controlled development phases
- GitHub and Vercel workflow
- Future custom-domain workflow

### Version 1.1 — Phase 1 environment corrections and approved content

- Next.js 16.3.0 and React 19.2.8 installed; the document was drafted
  assuming Next 15. Turbopack is the default dev bundler.
- `next lint` no longer exists in Next 16. `npm run lint` runs ESLint
  directly via eslint.config.mjs. Validation commands are unchanged.
- Tailwind CSS v4.3.3 installed. No tailwind.config file exists or should
  be created. Brand tokens live in the @theme block of app/globals.css.
- Phase 0 amended: docs and brand assets stage in a sibling folder and move
  into the project root after Phase 1, to avoid a create-next-app conflict.
- Brand assets rebuilt as traced vector with no font dependency. White and
  compass-only mark variants are now available. Only the Open Graph image
  remains outstanding.
- Fonts approved: Lora headings, Source Sans 3 body.
- Seven service descriptions approved.
- Diagnostics scope clarified to include in-scope repair work.
- Local toolchain: Node v24.11.0, npm 11.6.1, Git 2.49.0.
- Brand assets and project documents moved into the project root; the
  staging folder is retained as a frozen backup.
- Phase 2 complete: global foundation, brand tokens, fonts, and
  configuration files established.
- Brand assets re-optimized: navy SVG reduced from 366 KB to approximately
  203 KB with no visible change. Because Next.js serves local SVGs
  unoptimized while PNGs pass through next/image, the PNG variants are the
  preferred asset for on-page rendering at fixed sizes; SVGs are retained
  for large-scale and print use.
- Next.js agentRules injection disabled in next.config.ts to prevent
  generated guidance from being appended to CLAUDE.md.
- Phase 3 complete: header and navigation built. Header uses the white
  PNG logo variant; the placeholder page uses the navy PNG. Stale
  intrinsic dimensions from Phase 2 corrected.
- Chicago hero treatment approved: flag band at the hero base with the
  upper blue stripe serving as a waterline, a white powerboat
  silhouette with a low-amplitude bob honoring prefers-reduced-motion,
  and Chicago Red reserved for the flag stars and the phone
  call-to-action. Confined to the hero section.
- Phase 3 expected-files list corrected: the mobile navigation panel is
  implemented within Header.tsx rather than as a separate component.
- Documentation consistency pass: removed stale MobileNavigation.tsx
  references, updated Section 19 to Phase 4, resolved the Chicago Red
  allocation between header and hero, and made the boat bob amplitude
  relative rather than a fixed pixel value.
- Phase 4 complete: hero section built with the approved Chicago flag
  band, floating powerboat silhouette, and red primary phone CTA.
  Anchor scroll-margin added for the sticky header.
- Phase 4 revised: boat silhouette redrawn as a cabin cruiser flying a
  Chicago flag from a mast, centered and overlapped by the waterline,
  with increased bob amplitude. Header logo replaced with the compass
  mark plus a text wordmark for legibility.
- Phase 5 complete: services section built with seven approved service
  cards on a white background. Service photos rendered as styled
  placeholder blocks at 4:3, pending real imagery.
- Phase 6 complete: diagnostics positioning section built on navy with
  provisional copy pending owner verification.
- Phase 7 complete: about section built on a white background using the
  approved owner biography from config. No photo slot included; the
  Erik photo remains outstanding and would be added as a deliberate
  later change.
- Section order amended: About Erik now precedes Mobile, Dockside, and
  Service Area, matching the built implementation. Phase roadmap
  renumbered accordingly.
- Header desktop navigation moved from the md to the lg breakpoint. The
  nav wrapped between 768px and 900px, growing the sticky header to
  121px and obscuring anchored section headings.
- Phase 8 complete: mobile, dockside, and service area section built on
  navy using approved business facts from config. No map or coverage
  visual included.
- Phase 8 refined: labels added to the service-area facts, a single
  Chicago Blue rule added as a restrained accent, and the asset manifest
  updated to record that the Chicago waterfront photo has no slot in the
  built section.
- Phase 9 complete: contact section built on a white background with
  phone and email actions sourced from config. No contact form, no
  address, and no map — phone and email are the only approved contact
  methods.
- Phase 9 refined: distinguishing aria-labels added to the four phone
  links, small-label contrast raised above the 4.63:1 minimum, and the
  Phase 9 service-area divergence recorded.
- Phase 10 complete: site footer built with the compass mark, business
  name, phone and email actions, service area, hours, and a dynamic
  copyright year. Phone aria-labels changed from em dash to comma for
  screen-reader consistency.
