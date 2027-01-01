# Uzoma Nwaiwu, portfolio

Personal portfolio of Uzoma Nwaiwu, a Full-Stack Software Engineer and founder of Tavnit Technologies.

Live: https://uzoma-nwaiwu.vercel.app

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4 with CSS-variable design tokens
- GSAP and Lenis for motion, next-themes for light and dark
- Resend for the contact form, called from a Next.js route handler
- pnpm, deployed on Vercel

## What is in it

- One-page site: about, work (Aliquot, the Tavnit Technologies website and SiteOrbit), experience, stack, education and contact
- Contact form that posts to `/api/contact` (validation, honeypot, per-visitor rate limit, same-origin check)
- SEO: metadata, JSON-LD, `sitemap.xml`, `robots.txt`, generated Open Graph images
- `llms.txt` and `llms-full.txt`, generated from the same data as the page

## Run it locally

```bash
pnpm install
pnpm dev        # http://localhost:4410
```

Other scripts: `pnpm build`, `pnpm start`, `pnpm lint`, `pnpm typecheck`.

## Environment variables

Copy `.env.example` to `.env.local` and fill it in. Never commit `.env.local`.

| Variable | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` | Yes, for the contact form | Resend API key, server side only |
| `CONTACT_TO` | No | Inbox that receives messages (defaults to the address in `lib/site.ts`) |
| `CONTACT_FROM` | No | Sender address (defaults to Resend's test sender) |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical URL used in metadata, sitemap and `llms.txt` |

## Project layout

```
app/            routes, metadata files, API route
components/     page components and the contact form
lib/            site data (lib/site.ts, lib/data.ts) and llms generation
public/         images, work screenshots and the résumé PDF
```

Page content lives in `lib/site.ts` and `lib/data.ts`, so the page, JSON-LD and `llms` files stay in sync.

## Deploy

Pushes to `main` deploy to Vercel. Set the environment variables above in the Vercel project settings, then redeploy.

## Contact

- Email: uzomanwaiwu@gmail.com
- LinkedIn: https://www.linkedin.com/in/uzoma-nwaiwu
- GitHub: https://github.com/UzomaN-Hub
