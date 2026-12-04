# Progress

**Branch:** `redesign/v2` (not pushed, `main` untouched). **Dev server:** `pnpm dev` on port 4410 (3000, 4317 and 4318 are taken on this machine).

## Done

- [x] Studied both reference sites with real screenshots and their shipped CSS and JS (Playwright, light and dark).
- [x] Fresh scaffold: Next 16, React 19, Tailwind 4, GSAP, Lenis, next-themes. Old components, Tailwind config, EmailJS, framer-motion, lucide, `llm.txt` and the Repomix dump removed.
- [x] Design tokens, light and dark, no flash. Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono.
- [x] First pass of the page: hero, SiteOrbit feature, experience, education, stack, contact.
- [x] Content taken from the new CV (`UZOMA-NWAIWU-Resume.pdf`) and the SiteOrbit repo docs.
- [x] Portrait: `IMG_0879.jpg`, cropped to remove a sparkle watermark at the bottom-right edge.

## Next

- [ ] Review the first look with Uzoma; adjust copy, spacing, motion.
- [ ] Real contact route (Resend, honeypot, rate limit). The form currently opens the visitor's mail app.
- [x] SEO: JSON-LD, sitemap, robots (AI crawlers named), `llms.txt` and `llms-full.txt`, OG image, icons, manifest, security headers. See docs/seo.md.
- [ ] `/work/siteorbit` case study page.
- [ ] CI (typecheck, lint, build, Playwright and axe), Lighthouse budgets, Dependabot.
- [ ] Vercel deploy to `uzoma-nwaiwu.vercel.app`.

## Waiting on Uzoma

- [x] SiteOrbit API is on Render (confirmed). Location shown as Nigeria. No availability line.
- [ ] Recommendations: which people to add, with permission.
- [ ] Other projects to add after SiteOrbit.
