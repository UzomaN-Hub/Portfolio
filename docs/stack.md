# Stack

| Area | Choice | Version at install |
|---|---|---|
| Framework | Next.js, App Router, Turbopack | 16.5 |
| UI | React | 19.3 |
| Styling | Tailwind CSS v4, CSS-variable tokens in `app/globals.css` | 4.3 |
| Motion | GSAP + ScrollTrigger, Lenis (client island, dynamically imported) | 3.15, 1.3 |
| Theme | next-themes, `data-theme`, default light | 0.4 |
| Fonts | `next/font/google`: Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono | n/a |
| Language | TypeScript (5.9; 7.0 exists but is not yet supported by the Next toolchain) | 5.9 |
| Lint | ESLint 9 flat config with `eslint-config-next` | 9 |
| Package manager | pnpm | 10 |

Removed from the old site: framer-motion, lucide-react, @emailjs/browser, Tailwind 3 config, four Google fonts, `llm.txt`.

Run: `pnpm dev` (port 4410), `pnpm build`, `pnpm typecheck`, `pnpm lint`.
