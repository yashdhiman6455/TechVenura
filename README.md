# TechVenura

Production-ready website for TechVenura (Next.js App Router + TypeScript + Tailwind + shadcn/ui).

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev` - start dev server
- `npm run build` - production build
- `npm run start` - run production build
- `npm run lint` - lint
- `npm test` - unit tests (Vitest)
- `npx tsc --noEmit` - typecheck

## Editing content

All editable site content/placeholders live in `src/data/`:
- `site.ts` - brand, contact details, socials, navigation
- `services.ts` - services
- `projects.ts` - case studies / work
- `team.ts` - team placeholders
- `faqs.ts` - homepage FAQs
- `service-drop.ts` - hero service selector options and `/contact?type=...` links
- `footer.ts` - footer contact details, social links, and column links

Blog posts are MDX files in `src/content/blog/`; metadata helpers live in `src/lib/blog.ts`.

Contact details currently configured in `src/data/site.ts`:
- WhatsApp: `+91 8569885563` (`https://wa.me/918569885563`)
- Email: `dyash6455@gmail.com`
- Phone: `+91 8569885563`
- Address line is hidden until `siteConfig.address` is filled in; social links are placeholders (`[social links]`).

## Environment variables

See `.env.example`. Copy it to `.env.local` (gitignored) and set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` for contact form delivery. Server-side errors are logged on the server and shown to visitors as a friendly message.

## Architecture notes

- Animation ownership: GSAP/ScrollTrigger handles scroll reveals, Motion handles UI transitions and pointer tilt, and the hero renders a single blue SVG service drop with CSS wave, float, ripple, and icon crossfade. Reduced-motion preferences disable animations; cursor effects are skipped on touch devices.
- SEO: `src/app/layout.tsx` (metadata + Organization JSON-LD), `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, plus WebSite/Service/Article JSON-LD.
- Security: contact form uses Zod validation, honeypot, in-memory rate limiting, and security headers in `next.config.ts`.

## Deployment

Deploy on Vercel. Set environment variables from `.env.example` in project settings.
