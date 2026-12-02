# SEO, GEO and crawler setup

All URLs come from one place: `SITE_URL` in `lib/site.ts`, read from `NEXT_PUBLIC_SITE_URL` (default `https://uzoma-nwaiwu.vercel.app`). Moving to a Tavnit subdomain (for example `uzoma.tavnit.com`) means setting that variable in Vercel, then adding a 301 from the old host.

| Piece | File | Notes |
|---|---|---|
| Title, description, canonical, Open Graph, Twitter, robots meta | `app/layout.tsx`, copy in `lib/data.ts` (`seo`) | Title 62 characters, description under 170 |
| JSON-LD graph | `components/JsonLd.tsx` | Person, Organization (Tavnit Technologies, StackWise Solutions, with founder links), WebSite, ProfilePage, SoftwareSourceCode (SiteOrbit) |
| `robots.txt` | `app/robots.ts` | Allows all crawlers, names the main AI search and training bots explicitly, lists the sitemap |
| `sitemap.xml` | `app/sitemap.ts` | Home only for now; add case-study URLs when they exist |
| `llms.txt`, `llms-full.txt` | `app/llms.txt`, `app/llms-full.txt`, `lib/llms.ts` | Generated from the same data as the page, so they cannot go stale |
| Social image | `app/opengraph-image.tsx`, `app/twitter-image.tsx` | Generated at build time, 1200 by 630 |
| Icons, manifest | `app/icon.svg`, `app/apple-icon.tsx`, `app/manifest.ts` | `/favicon.ico` rewrites to the SVG |
| Security headers | `next.config.mjs` | nosniff, frame, referrer and permissions policies |

## When the domain changes

1. Set `NEXT_PUBLIC_SITE_URL` on Vercel.
2. Add the new property in Google Search Console and Bing Webmaster Tools, verify it, submit `sitemap.xml`.
3. Redirect the old host to the new one with a 301.
4. Update the `sameAs` and any external profile links that point at the old URL.

## Still to do

- Search Console verification token for the new property (the old token was for the lapsed domain).
- A `/work/siteorbit` page so each project can rank on its own.
- Analytics, only when you choose one (a privacy-light option is recommended).
