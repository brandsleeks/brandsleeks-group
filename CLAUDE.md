# CLAUDE.md — Brandsleeks Group Ltd

## Mission
Build the institutional website of Brandsleeks Group Ltd, a UK holding company that creates and operates specialised businesses.

## Non-negotiables
- Use only assets from `/public/brand`.
- Preserve logo proportions. Never redraw, stretch, rotate or add effects.
- The site must feel institutional, restrained and durable.
- Gold is an accent, never a dominant background.
- No generic AI illustrations, stock-office photos, handshakes, fake testimonials or invented portfolio companies.
- Do not add sections, pages, claims or metrics without explicit approval.
- English only.
- Mobile-first, accessible, fast and SEO-ready.

## Stack
Next.js 15+, App Router, TypeScript strict, Tailwind CSS, shadcn/ui only where useful, subtle motion, Vercel.

## Required pages
`/`, `/companies`, `/about`, `/contact`, `/legal`, `/privacy`

## Required checks
`npm run lint`, `npm run typecheck`, `npm run build`
Lighthouse target: 95+.
