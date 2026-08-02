# Web design system

> **Role in the documentation hierarchy:** this document translates the [Design Constitution](./DESIGN_CONSTITUTION.md) into concrete UI rules — spacing, grid, motion timing and component vocabulary. It implements the Constitution; it does not redefine it. The values below are the current expression of Constitution §5 (Layout Philosophy) and §7 (Interaction Philosophy) and may be revisited as the medium changes, provided the underlying philosophy they serve does not.

- Max width: 1280px
- Reading width: 720px
- Grid: 12 columns desktop, 4 mobile
- Base spacing: 8px
- Section spacing: 96–160px desktop, 64–96px mobile
- Radius: 0–8px
- Shadows: minimal
- Motion: opacity/translate only, 180–500ms, and only ever in response to something the visitor has done (a scroll into view, a focus, a click). Motion that plays automatically on load, without visitor action, is not permitted — see Constitution §7 (Interaction Philosophy) and §11 (Forbidden Patterns).

## Components
Header, Hero, SectionIntro, CompanyCard, PrincipleRow, ContactCTA, Footer.

This is a shared vocabulary for naming recurring UI, not licence to assemble every page from interchangeable blocks. Constitution §6 (Architectural Philosophy) and §5 (Layout Philosophy) still require each page to read as a single authored composition.

## Forbidden
The complete, governing list is Constitution §11 (Forbidden Patterns) and supersedes everything below. Two implementation-level additions, specific enough to this medium that they don't belong in the Constitution itself:
- Parallax scrolling effects.
- Any load-triggered entrance animation (see Motion, above).
