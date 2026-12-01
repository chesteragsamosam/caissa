# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands
- Install dependencies: `pnpm install`
- Development server: `pnpm run dev`
- Build for production: `pnpm run build`
- Static site generation: `pnpm run generate`
- Preview production build: `pnpm run preview`

## Architecture
The project is built with Nuxt (modern structure) and deployed to GitHub Pages.

- `app/`: Frontend application code.
  - `pages/`: File-based routing.
  - `components/`: Reusable Vue components.
  - `layouts/`: Page layout wrappers.
  - `assets/`: Global styles and static assets.
  - `data/`: Static data used across the frontend.
- `server/`: Nitro server engine.
  - `api/`: API endpoints serving the frontend.
- `shared/`: Logic and types shared between the client and server.
- `workers/`: Independent edge functions or Cloudflare Workers (e.g., `digital-twin`).
- `public/`: Static files served at the root.

### Brand assets
The logo is the "Board Core" mark. There is one canonical geometry and new
artwork must use it rather than redrawing it:

- `app/components/site/Mark.vue` — the mark on the site, drawn in parts so it
  can animate. Motion lives in `app/assets/css/mark.css`; its base rules are
  the finished logo, so the static mark is always correct.
- `public/brand/svg/` — the vector masters (mark, lockups, tiles, avatars),
  each in standard and reversed form. `public/logo.svg` is the same mark.
- `public/brand/png/`, `public/brand/social/` — exports of those masters.

Current geometry: the circuit trace is `M73 60H97` and the node is a ring at
`cx=105 r=7.5` with a filled `r=3.4` centre. The hairline between the ring and
the notches is cut out by a mask rather than painted, on light and dark alike,
so it shows the ground behind the mark and is truly empty in a transparent
export. Older artwork has the trace
running under the board (`M60 60H103`) and a hollow node — that version is
retired. When in doubt, copy a file from `public/brand/svg/` instead of
hand-writing the paths.

The design canvas "CAISSA Logo Concepts" is upstream of all of this: logo,
motion sheets, website mockups and the Facebook post set. Check it before
designing anything new, and keep it and the repo in step.

Regenerating after a mark change:
- Open Graph images: `node scripts/og/make-og.cjs`
- Brand kit and social covers: generated outside the repo; see
  `public/brand/README.txt`.

### Tech Stack
- **Framework:** Nuxt
- **Language:** TypeScript
- **Styling:** Tailwind CSS (via `@tailwindcss/vite`)
- **Deployment:** GitHub Pages (via `nitro` preset)
- **External APIs:** OpenRouter API for AI functionality.
