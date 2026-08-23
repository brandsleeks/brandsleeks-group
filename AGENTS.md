# AGENTS.md — Brandsleeks Group Ltd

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

## Governance freeze
- The governance framework is complete: `DESIGN_CONSTITUTION.md`, `DECISION_CONSTITUTION.md`, `BRAND.md`, `DESIGN_SYSTEM.md`, `SITE_SPEC.md`.
- Do not create a new governance document, constitution, philosophical framework or permanent doctrine unless a real project decision cannot be resolved using this existing framework.
- Hypothetical future scenarios, architectural completeness and intellectual curiosity are not sufficient justification.
- Governance evolves only in response to demonstrated limitations encountered during real product development or real organisational growth.
- Default assumption: the answer already exists somewhere in the current governance framework.
- Documentation exists to accelerate execution, never to replace it.

## Stack
Next.js 15+, App Router, TypeScript strict, Tailwind CSS, shadcn/ui only where useful, subtle motion, Vercel.

## Required pages
`/`, `/companies`, `/about`, `/contact`, `/legal`, `/privacy`

## Required checks
`npm run lint`, `npm run typecheck`, `npm run build`
Lighthouse target: 95+.
