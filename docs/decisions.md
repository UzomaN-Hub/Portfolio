# Decisions

## D-001 Fresh scaffold on a branch, not an in-place upgrade
Old site: Next 14, Tailwind 3, four fonts, framer-motion, hard-coded content. Nearly every file changed, so a clean tree is clearer than a migration. Work is on `redesign/v2`; `main` is untouched until approved.

## D-002 Next.js, matching both reference sites
Both references are Next.js. GSAP ScrollTrigger and Lenis are in TrustedTrucks' bundles. Staying on Next keeps server rendering for SEO.

## D-003 Fonts: Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono
Taken from Automaark. Instrument Serif is dropped (Uzoma listed it as generic). Self-hosted through `next/font`.

## D-004 Colour: off-white page, graphite panels, one burnt-orange accent
Light `#f4f3ef`, graphite `#1c1d21`, accent `#d9541e`. Orange is used for fills and large type; `#b0400d` is the small-text variant because `#d9541e` is about 4:1 on off-white. Dark mode: `#0e0f11` page, accent `#ef6b36`.

## D-005 Motion: GSAP and Lenis on one ticker, transform and opacity only
Lenis is driven from `gsap.ticker`, so there is a single animation frame loop. Nothing animates layout properties. Reveal hiding is applied only after JS starts, so content is visible without JavaScript. Everything is skipped under `prefers-reduced-motion`.

## D-006 Only SiteOrbit for now
One project, shown in depth: real screenshots, the four-role table, what broke in production, decisions. More projects slot in later.

## D-007 The CV is the source of truth for facts
Where the old site and the CV disagree, the CV wins (StackWise Solutions, Jenga dates, certificate, education dates). The old "Eva Enterprise" internship is not on the CV and is omitted.

## D-008 Design rules (checked in review)
No em dashes, no arrows on buttons, no sparkles, no decorative badges, no invented statistics, no gradients, buttons differ by role (large solid primary, text-link secondary), no generic copy.

## D-009 Contact form is a mailto compose for now
A real server route with Resend, a honeypot and rate limiting comes with the SEO and CI work. The honeypot field is already in the form.
